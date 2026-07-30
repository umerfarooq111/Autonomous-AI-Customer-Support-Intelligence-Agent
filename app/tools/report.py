from langchain_core.tools import tool


@tool
def generate_report(
    analysis: str
):
    """
    Convert analysis into final customer intelligence report.
    """

    return analysis