from pathlib import Path

for root in (Path("app"), Path("components"), Path("lib")):
    for path in root.rglob("*"):
        if path.is_file() and path.suffix in {".ts", ".tsx", ".css", ".md"}:
            text = path.read_text(encoding="utf-8")
            for line_number, line in enumerate(text.splitlines(), 1):
                if "Ã" in line or "Â" in line or "â" in line:
                    print(f"{path}:{line_number}:{ascii(line)}")
