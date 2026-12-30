/**
 * Extract LSD question bank from Dap an LSD.xlsx into banks/lsd.md.
 * Answers are identified by cell fill color #FFFCE5CD on option columns C-F.
 *
 * Usage:
 *   node scripts/extract-lsd-xlsx.mjs <path-to-lsd.xlsx>
 */
import fs from "fs";
import path from "path";
import zlib from "zlib";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const ANSWER_FILL_RGB = "FFFCE5CD";
const OPTION_COLS = ["C", "D", "E", "F"];
const OPTION_LETTERS = ["A", "B", "C", "D"];

/** Minimal ZIP reader (Central Directory) using built-in zlib. */
function readZipEntries(buf) {
    // Locate End of Central Directory (EOCD) signature 0x06054b50
    let eocdOffset = -1;
    for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
        if (buf.readUInt32LE(i) === 0x06054b50) {
            eocdOffset = i;
            break;
        }
    }
    if (eocdOffset === -1) throw new Error("Invalid XLSX (ZIP EOCD not found)");

    const cdCount = buf.readUInt16LE(eocdOffset + 10);
    const cdOffset = buf.readUInt32LE(eocdOffset + 16);
    const entries = new Map();

    let pos = cdOffset;
    for (let n = 0; n < cdCount; n++) {
        if (buf.readUInt32LE(pos) !== 0x02014b50) {
            throw new Error("Invalid ZIP Central Directory header");
        }
        const compression = buf.readUInt16LE(pos + 10);
        const compSize = buf.readUInt32LE(pos + 20);
        const nameLen = buf.readUInt16LE(pos + 28);
        const extraLen = buf.readUInt16LE(pos + 30);
        const commentLen = buf.readUInt16LE(pos + 32);
        const localHeaderOffset = buf.readUInt32LE(pos + 42);
        const name = buf.subarray(pos + 46, pos + 46 + nameLen).toString("utf8");
        pos += 46 + nameLen + extraLen + commentLen;

        const lhNameLen = buf.readUInt16LE(localHeaderOffset + 26);
        const lhExtraLen = buf.readUInt16LE(localHeaderOffset + 28);
        const dataStart = localHeaderOffset + 30 + lhNameLen + lhExtraLen;
        const raw = buf.subarray(dataStart, dataStart + compSize);

        let content;
        if (compression === 0) content = raw;
        else if (compression === 8) content = zlib.inflateRawSync(raw);
        else throw new Error(`Unsupported ZIP compression method ${compression} for ${name}`);

        entries.set(name, content.toString("utf8"));
    }
    return entries;
}

function decodeXmlEntities(str) {
    return str
        .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
        .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&");
}

function normalizeText(str) {
    return decodeXmlEntities(String(str || ""))
        .normalize("NFC")
        .replace(/\s+/g, " ")
        .trim();
}

function parseSharedStrings(xml) {
    const out = [];
    const siRe = /<si\b[^>]*>([\s\S]*?)<\/si>/g;
    let m;
    while ((m = siRe.exec(xml)) !== null) {
        const body = m[1];
        const parts = [];
        const tRe = /<t\b[^>]*>([\s\S]*?)<\/t>/g;
        let tm;
        while ((tm = tRe.exec(body)) !== null) {
            parts.push(tm[1]);
        }
        out.push(normalizeText(parts.join("")));
    }
    return out;
}

function parseCellFillRgbs(stylesXml) {
    const fillsMatch = stylesXml.match(/<fills\b[^>]*>([\s\S]*?)<\/fills>/);
    const fills = [];
    if (fillsMatch) {
        const fillRe = /<fill\b[^>]*>([\s\S]*?)<\/fill>/g;
        let fm;
        while ((fm = fillRe.exec(fillsMatch[1])) !== null) {
            const inner = fm[1];
            const isSolid = /patternType="solid"/.test(inner);
            const fgMatch = inner.match(/<fgColor\b[^>]*\brgb="([0-9A-Fa-f]{8})"/);
            fills.push(isSolid && fgMatch ? fgMatch[1].toUpperCase() : null);
        }
    }

    const cellXfsMatch = stylesXml.match(/<cellXfs\b[^>]*>([\s\S]*?)<\/cellXfs>/);
    const xfToRgb = [];
    if (cellXfsMatch) {
        const xfRe = /<xf\b([^>]*)\/?>/g;
        let xm;
        while ((xm = xfRe.exec(cellXfsMatch[1])) !== null) {
            const fillIdMatch = xm[1].match(/\bfillId="(\d+)"/);
            const fillId = fillIdMatch ? parseInt(fillIdMatch[1], 10) : 0;
            xfToRgb.push(fills[fillId] || null);
        }
    }
    return xfToRgb;
}

function parseSheetRows(sheetXml, sharedStrings, xfToRgb) {
    const questions = [];
    const rowRe = /<row\b([^>]*)>([\s\S]*?)<\/row>/g;
    let rm;
    while ((rm = rowRe.exec(sheetXml)) !== null) {
        const rowNumMatch = rm[1].match(/\br="(\d+)"/);
        const rowNum = rowNumMatch ? parseInt(rowNumMatch[1], 10) : 0;
        if (rowNum <= 1) continue;

        const cells = {};
        const answerCols = [];
        const cellRe = /<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g;
        let cm;
        while ((cm = cellRe.exec(rm[2])) !== null) {
            const attrs = cm[1];
            const body = cm[2] || "";
            const refMatch = attrs.match(/\br="([A-Z]+)\d+"/);
            if (!refMatch) continue;
            const col = refMatch[1];
            const typeMatch = attrs.match(/\bt="([^"]+)"/);
            const cellType = typeMatch ? typeMatch[1] : "";
            const styleMatch = attrs.match(/\bs="(\d+)"/);
            const styleIdx = styleMatch ? parseInt(styleMatch[1], 10) : 0;

            let value = "";
            if (cellType === "s") {
                const vMatch = body.match(/<v>(\d+)<\/v>/);
                if (vMatch) value = sharedStrings[parseInt(vMatch[1], 10)] ?? "";
            } else if (cellType === "inlineStr") {
                const parts = [];
                const tRe = /<t\b[^>]*>([\s\S]*?)<\/t>/g;
                let tm;
                while ((tm = tRe.exec(body)) !== null) parts.push(tm[1]);
                value = normalizeText(parts.join(""));
            } else {
                const vMatch = body.match(/<v>([\s\S]*?)<\/v>/);
                if (vMatch) value = normalizeText(vMatch[1]);
            }

            cells[col] = value;

            if (OPTION_COLS.includes(col) && xfToRgb[styleIdx] === ANSWER_FILL_RGB) {
                answerCols.push(col);
            }
        }

        const qText = cells.B || "";
        if (!qText) continue;

        const options = OPTION_COLS.map((c) => cells[c] || "");
        if (options.some((o) => !o)) {
            throw new Error(`Row ${rowNum} (STT ${cells.A}): missing option text`);
        }
        if (answerCols.length !== 1) {
            throw new Error(
                `Row ${rowNum} (STT ${cells.A}): expected 1 highlighted answer (${ANSWER_FILL_RGB}), got ${answerCols.length} (${answerCols.join(",")})`
            );
        }

        const answerIndex = OPTION_COLS.indexOf(answerCols[0]);
        questions.push({
            rowNum,
            stt: cells.A || String(questions.length + 1),
            text: qText,
            options,
            answerLetter: OPTION_LETTERS[answerIndex],
        });
    }
    return questions;
}

function main() {
    const xlsxPath = process.argv[2];
    if (!xlsxPath) {
        console.error("Usage: node scripts/extract-lsd-xlsx.mjs <path-to-lsd.xlsx>");
        process.exit(1);
    }

    const buf = fs.readFileSync(xlsxPath);
    const entries = readZipEntries(buf);
    const sharedStrings = parseSharedStrings(entries.get("xl/sharedStrings.xml") || "");
    const xfToRgb = parseCellFillRgbs(entries.get("xl/styles.xml") || "");
    const sheetXml = entries.get("xl/worksheets/sheet1.xml");
    if (!sheetXml) throw new Error("xl/worksheets/sheet1.xml not found");

    const questions = parseSheetRows(sheetXml, sharedStrings, xfToRgb);
    const blocks = questions.map((q) => {
        const optLines = q.options.map((opt, idx) => `${OPTION_LETTERS[idx]}. ${opt}`);
        return [q.text, ...optLines, q.answerLetter].join("\n");
    });

    const outPath = path.join(ROOT, "banks", "lsd.md");
    fs.writeFileSync(outPath, blocks.join("\n\n") + "\n", "utf8");
    console.log(`Extracted ${questions.length} questions -> ${outPath}`);
}

main();
