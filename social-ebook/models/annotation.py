import re
import uuid


class Annotation:
    """
    Represents a user's annotation on a specific passage of a book.

    The highlighted passage is extracted automatically using regex,
    capturing everything between (and including) the start and end words.
    """

    def __init__(
        self,
        user,
        book,
        start_word: str,
        end_word: str,
        comment: str,
    ) -> None:
        self.id: str = str(uuid.uuid4())
        self.user = user
        self.book = book
        self.comment: str = comment
        self.highlighted_text: str = self._extract_passage(
            book.content, start_word, end_word
        )

    def _extract_passage(self, content: str, start_word: str, end_word: str) -> str:
        """Use regex to extract text from start_word through end_word (inclusive)."""
        pattern = re.compile(
            re.escape(start_word) + r"(.*?)" + re.escape(end_word),
            re.DOTALL | re.IGNORECASE,
        )
        match = pattern.search(content)
        if not match:
            raise ValueError(
                f"Could not find a passage between '{start_word}' and '{end_word}' "
                "in the book content. Please check your start/end words and try again."
            )
        return (start_word + match.group(1) + end_word).strip()

    def __repr__(self) -> str:
        return (
            f"Annotation(id={self.id[:8]}..., "
            f"user={self.user.username!r}, "
            f"book={self.book.title!r})"
        )
