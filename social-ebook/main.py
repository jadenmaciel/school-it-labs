"""
Social E-Book -- Terminal Demo
CS-1410 Final Project | Southern Utah University
"""

from models import User, Book, Annotation
from utils import (
    print_banner,
    print_section,
    print_result_card,
    print_success,
    print_error,
    prompt,
    Colors,
)


def collect_book_content() -> str:
    """
    Read multi-line book content from stdin.
    User types lines of text; typing '---EOF---' on its own line ends input.
    """
    print(
        Colors.GRAY
        + "  (Enter the book content below. Type  ---EOF---  on a new line when done.)\n"
        + Colors.RESET
    )
    lines = []
    while True:
        line = input(Colors.DIM + "  > " + Colors.RESET)
        if line.strip() == "---EOF---":
            break
        lines.append(line)
    return "\n".join(lines)


def run() -> None:
    print_banner()

    # ------------------------------------------------------------------
    # Step 1: User
    # ------------------------------------------------------------------
    print_section("Step 1 - Create User")
    username = prompt("Enter your username")
    while not username:
        print_error("Username cannot be empty.")
        username = prompt("Enter your username")

    user = User(username)
    print_success(f"User '{user.username}' created  (ID: {user.id[:8]}...)")

    # ------------------------------------------------------------------
    # Step 2: Book
    # ------------------------------------------------------------------
    print_section("Step 2 - Add a Book")
    title = prompt("Enter the book title")
    while not title:
        print_error("Title cannot be empty.")
        title = prompt("Enter the book title")

    print(Colors.YELLOW + Colors.BOLD + "\n  Book Content" + Colors.RESET)
    content = collect_book_content()
    while not content.strip():
        print_error("Book content cannot be empty.")
        content = collect_book_content()

    book = Book(title, content)
    print_success(
        f"Book '{book.title}' imported  "
        f"(ID: {book.id[:8]}...  |  Date: {book.import_date.strftime('%Y-%m-%d')})"
    )

    # ------------------------------------------------------------------
    # Step 3: Annotation
    # ------------------------------------------------------------------
    print_section("Step 3 - Create an Annotation")
    print(
        Colors.GRAY
        + "  Select a passage by providing the first and last word of the excerpt.\n"
        + Colors.RESET
    )

    annotation = None
    while annotation is None:
        start_word = prompt("Start word (first word of passage)")
        end_word   = prompt("End word   (last word of passage)")

        if not start_word or not end_word:
            print_error("Start and end words cannot be empty.")
            continue

        try:
            comment = prompt("Your comment / annotation")
            annotation = Annotation(user, book, start_word, end_word, comment)
        except ValueError as exc:
            print_error(str(exc))
            print(Colors.GRAY + "  Please try different start/end words.\n" + Colors.RESET)

    user.add_annotation(annotation)
    print_success("Annotation saved.")

    # ------------------------------------------------------------------
    # Step 4: Display result
    # ------------------------------------------------------------------
    print_section("Result")
    print_result_card(annotation)

    total = len(user.annotations)
    print(
        Colors.GRAY
        + f"  {user.username} now has {total} annotation{'s' if total != 1 else ''}.\n"
        + Colors.RESET
    )


if __name__ == "__main__":
    try:
        run()
    except KeyboardInterrupt:
        print("\n\n" + Colors.GRAY + "  Session ended." + Colors.RESET + "\n")
