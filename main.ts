import { isUtf8 } from "node:buffer";
import { readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

try {
  const bytes = readFileSync(new URL("./sentence.txt", import.meta.url));

  if (!isUtf8(bytes)) {
    throw new Error("sentence.txt must be valid UTF-8.");
  }

  const text = bytes.toString("utf8");

  if (!text.endsWith("\n") || text.endsWith("\n\n")) {
    throw new Error("sentence.txt must end with exactly one LF.");
  }

  const line = text.slice(0, -1);

  if (line.trim() === "" || /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(line)) {
    throw new Error(
      "sentence.txt must contain one nonempty line without control, formatting, or line-separator characters.",
    );
  }

  const characterCount = Array.from(line).length;
  const wordCount = line.trim().split(/\s+/u).length;

  if (characterCount > 200 || wordCount > 30) {
    throw new Error(
      `sentence.txt has ${characterCount} Unicode code points and ${wordCount} words; the limits are 200 and 30.`,
    );
  }

  const destination = process.env.MAKEFUN_OUTPUT_DIR;

  if (destination !== undefined) {
    if (destination === "") {
      throw new Error("MAKEFUN_OUTPUT_DIR must be nonempty when set.");
    }

    if (!statSync(destination).isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name an existing directory.");
    }

    writeFileSync(join(destination, "entry.txt"), bytes);
  }

  process.stdout.write(bytes);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`Entry error: ${message}\n`);
  process.exitCode = 1;
}
