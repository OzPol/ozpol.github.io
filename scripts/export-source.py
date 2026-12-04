"""Package the source used by GitHub Pages."""

from argparse import ArgumentParser
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    output = parser.parse_args().output
    root = Path(__file__).resolve().parents[1]
    paths = [root / name for name in (".gitignore", "README.md", "package.json", "package-lock.json")]
    for folder in (".github", "content", "scripts", "src"):
        paths.extend(file for file in (root / folder).rglob("*") if file.is_file() and not file.is_symlink())
    output.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(output, "w", compression=ZIP_DEFLATED, compresslevel=8) as archive:
        for file in sorted(paths):
            archive.write(file, file.relative_to(root))
    print(f"Exported {output}")


if __name__ == "__main__":
    main()
