from pydantic import BaseModel, Field

class ProblemRequest(BaseModel):
    statement: str = Field(min_length=20, max_length=12000)

class TestCase(BaseModel):
    input: str
    expected_output: str
    explanation: str = ""

class TestCaseSet(BaseModel):
    cases: list[TestCase]
