"""Terminal display helpers - ANSI colors, banners, and result cards."""

import shutil


class Colors:
    RESET  = "\033[0m"
    BOLD   = "\033[1m"
    DIM    = "\033[2m"

    # Project palette: deep navy + crimson red (SUU theme)
    RED    = "\033[91m"
    CRIMSON = "\033[31m"
    BLUE   = "\033[94m"
    NAVY   = "\033[34m"
    WHITE  = "\033[97m"
    GRAY   = "\033[90m"
    GREEN  = "\033[92m"
    YELLOW = "\033[93m"
    CYAN   = "\033[96m"


def _term_width() -> int:
    return min(shutil.get_terminal_size(fallback=(80, 24)).columns, 90)


def _hline(char: str = "-", color: str = Colors.NAVY) -> str:
    return color + char * _term_width() + Colors.RESET


def print_banner() -> None:
    width = _term_width()
    banner_lines = [
        r"  ____             _       _   _____       ____              _  ",
        r" / ___|  ___   ___(_) __ _| | | ____|     | __ )  ___   ___ | |__ ",
        r" \___ \ / _ \ / __| |/ _` | | |  _|  ___ |  _ \ / _ \ / _ \| |/ /",
        r"  ___) | (_) | (__| | (_| | | | |___ |___|| |_) | (_) | (_) |   < ",
        r" |____/ \___/ \___|_|\__,_|_| |_____|      |____/ \___/ \___/|_|\_|",
    ]
    print()
    print(Colors.NAVY + "=" * width + Colors.RESET)
    for line in banner_lines:
        pad = (width - len(line)) // 2
        print(Colors.BOLD + Colors.BLUE + " " * pad + line + Colors.RESET)
    print()
    subtitle = "Collaborative Reading & Annotation System"
    pad = (width - len(subtitle)) // 2
    print(Colors.DIM + Colors.WHITE + " " * pad + subtitle + Colors.RESET)
    authors = "Jack Lundula  |  Han Nguyen  |  Alix Vincent  |  Lam Nguyen  |  Jaden Maciel Shapiro"
    pad = (width - len(authors)) // 2
    print(Colors.GRAY + " " * pad + authors + Colors.RESET)
    institution = "CS-1410  |  Southern Utah University  |  Mentor: Dr. Prosenjit Chatterjee"
    pad = (width - len(institution)) // 2
    print(Colors.GRAY + " " * pad + institution + Colors.RESET)
    print(Colors.NAVY + "=" * width + Colors.RESET)
    print()


def print_section(title: str) -> None:
    width = _term_width()
    print()
    print(_hline("=", Colors.CRIMSON))
    label = f"  {title.upper()}  "
    pad = (width - len(label)) // 2
    print(Colors.BOLD + Colors.RED + " " * pad + label + Colors.RESET)
    print(_hline("=", Colors.CRIMSON))
    print()


def print_result_card(annotation) -> None:
    """Pretty-print the final annotation result in a bordered card."""
    width = _term_width()
    inner = width - 4

    def box_line(content: str, label_color: str = Colors.BLUE, value_color: str = Colors.WHITE) -> None:
        parts = content.split(":", 1)
        if len(parts) == 2:
            label, value = parts[0] + ":", parts[1]
            line = label_color + Colors.BOLD + label + Colors.RESET + value_color + value + Colors.RESET
            # Strip ANSI for length calculation
            plain = label + value
        else:
            line = value_color + content + Colors.RESET
            plain = content

        # Wrap long lines
        if len(plain) > inner:
            chunks = [plain[i:i+inner] for i in range(0, len(plain), inner)]
            print(Colors.NAVY + "| " + Colors.RESET + line)
            for chunk in chunks[1:]:
                print(Colors.NAVY + "|   " + Colors.RESET + Colors.WHITE + chunk + Colors.RESET)
        else:
            print(Colors.NAVY + "| " + Colors.RESET + line)

    print()
    print(Colors.NAVY + Colors.BOLD + "+" + "-" * (width - 2) + "+" + Colors.RESET)
    title_label = "  ANNOTATION RESULT"
    print(Colors.NAVY + "|" + Colors.BOLD + Colors.YELLOW + title_label.center(width - 2) + Colors.RESET + Colors.NAVY + "|" + Colors.RESET)
    print(Colors.NAVY + "+" + "-" * (width - 2) + "+" + Colors.RESET)
    print(Colors.NAVY + "|" + " " * (width - 2) + "|" + Colors.RESET)

    fields = [
        ("Book Title",       annotation.book.title,            Colors.CYAN),
        ("Import Date",      annotation.book.import_date.strftime("%Y-%m-%d %H:%M"), Colors.GRAY),
        ("Annotated By",     annotation.user.username,          Colors.GREEN),
        ("Annotation ID",    annotation.id[:8] + "...",         Colors.GRAY),
    ]
    for label, value, color in fields:
        padded = f"  {Colors.BOLD}{Colors.BLUE}{label}:{Colors.RESET}  {color}{value}{Colors.RESET}"
        print(Colors.NAVY + "| " + Colors.RESET + padded)

    print(Colors.NAVY + "|" + Colors.RESET)
    print(Colors.NAVY + "|  " + Colors.BOLD + Colors.YELLOW + "Highlighted Passage:" + Colors.RESET)
    print(Colors.NAVY + "|" + Colors.RESET)

    # Word-wrap the passage
    passage_words = annotation.highlighted_text.split()
    current_line = "    "
    for word in passage_words:
        if len(current_line) + len(word) + 1 > inner:
            print(Colors.NAVY + "|" + Colors.RESET + Colors.CYAN + current_line + Colors.RESET)
            current_line = "    " + word
        else:
            current_line += (" " if current_line.strip() else "") + word
    if current_line.strip():
        print(Colors.NAVY + "|" + Colors.RESET + Colors.CYAN + current_line + Colors.RESET)

    print(Colors.NAVY + "|" + Colors.RESET)
    print(Colors.NAVY + "|  " + Colors.BOLD + Colors.YELLOW + "Comment:" + Colors.RESET)
    comment_words = annotation.comment.split()
    current_line = "    "
    for word in comment_words:
        if len(current_line) + len(word) + 1 > inner:
            print(Colors.NAVY + "|" + Colors.RESET + Colors.WHITE + current_line + Colors.RESET)
            current_line = "    " + word
        else:
            current_line += (" " if current_line.strip() else "") + word
    if current_line.strip():
        print(Colors.NAVY + "|" + Colors.RESET + Colors.WHITE + current_line + Colors.RESET)

    print(Colors.NAVY + "|" + " " * (width - 2) + "|" + Colors.RESET)
    print(Colors.NAVY + Colors.BOLD + "+" + "-" * (width - 2) + "+" + Colors.RESET)
    print()


def print_success(message: str) -> None:
    print(Colors.GREEN + Colors.BOLD + "  [OK] " + Colors.RESET + Colors.GREEN + message + Colors.RESET)


def print_error(message: str) -> None:
    print(Colors.RED + Colors.BOLD + "  [ERROR] " + Colors.RESET + Colors.RED + message + Colors.RESET)


def prompt(label: str, color: str = Colors.YELLOW) -> str:
    """Styled input prompt. Returns stripped input."""
    arrow = Colors.BOLD + Colors.NAVY + " >> " + Colors.RESET
    styled_label = color + Colors.BOLD + label + Colors.RESET
    return input(styled_label + arrow).strip()
