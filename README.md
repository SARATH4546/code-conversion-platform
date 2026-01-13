Code Weaver
A multi-language code understanding and transformation framework for students and developers

GitHub license
GitHub stars
GitHub forks

📋 Table of Contents
Overview

Features

Tech Stack

Installation

Quick Start

Usage

API Reference

Project Structure

Examples

Development

Contributing

Troubleshooting

License

🎯 Overview
Code Weaver is a framework designed for understanding, analyzing, and transforming code across multiple programming languages. Built as a learning resource for students and developers, it helps you understand code patterns, dependencies, and enables intelligent code transformations.

Key Goals
Learn how code analysis works across different languages

Understand code structure and dependencies in depth

Transform and refactor code with confidence

Support multiple languages with a unified API

Project Status
🚧 Active Development - This is a student/learning project and welcomes collaboration

✨ Features
✅ Multi-language code parsing (Python, JavaScript, Java, C++)

✅ Dependency graph generation and visualization

✅ Code transformation and refactoring utilities

✅ Cross-language code analysis

✅ Plugin system for custom transformations

✅ Educational documentation and examples

✅ CLI and programmatic APIs

🛠 Tech Stack
Languages Supported: Python, JavaScript, Java, C++ (extensible)

Core Dependencies:

AST parsers for multiple languages

Graph libraries for dependency analysis

Plugin framework for extensibility

Development: Python 3.8+

Testing: pytest, unittest

📦 Installation
Prerequisites
Ensure you have installed:

Python 3.8+

pip or pipenv

Git

From Source
Clone the repository:

bash
git clone https://github.com/SARATH4546/code-weaver.git
cd code-weaver
Create a virtual environment:

bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
Install dependencies:

bash
pip install -r requirements.txt
Install in development mode (recommended):

bash
pip install -e .
Optional: Development Dependencies
For contributing or running tests:

bash
pip install -r requirements-dev.txt
🚀 Quick Start
Parse and analyze a Python file:

python
from code_weaver import CodeAnalyzer

# Analyze a Python file
analyzer = CodeAnalyzer(language='python')
ast_tree = analyzer.parse_file('example.py')

# Get dependencies
dependencies = analyzer.get_dependencies(ast_tree)
print(dependencies)

# Generate visualization
analyzer.visualize_dependencies('output.png')
Analyze JavaScript code:

python
from code_weaver import CodeAnalyzer

analyzer = CodeAnalyzer(language='javascript')
tree = analyzer.parse('const x = require("module");')
imports = analyzer.extract_imports(tree)
📖 Usage
Basic Analysis
python
from code_weaver import CodeAnalyzer, CodeVisitor

# Create analyzer for your language
analyzer = CodeAnalyzer(language='python')

# Parse code
code = """
def calculate(a, b):
    return a + b
"""
tree = analyzer.parse(code)

# Visit nodes
visitor = CodeVisitor()
visitor.visit(tree)
Extract Function Definitions
python
analyzer = CodeAnalyzer(language='python')
tree = analyzer.parse(source_code)

# Get all functions
functions = analyzer.get_functions(tree)
for func in functions:
    print(f"Function: {func.name}, Line: {func.line}")
Code Transformation
python
from code_weaver import CodeTransformer

transformer = CodeTransformer(language='python')

# Transform function names to snake_case
result = transformer.rename_functions_to_snake_case(source_code)
print(result)
Dependency Analysis
python
from code_weaver.analysis import DependencyAnalyzer

dep_analyzer = DependencyAnalyzer()
deps = dep_analyzer.analyze_directory('src/')

# Get dependency graph
graph = dep_analyzer.get_dependency_graph()
print(f"Total files: {graph.number_of_nodes()}")
print(f"Total dependencies: {graph.number_of_edges()}")
🔧 API Reference
CodeAnalyzer
Main class for code parsing and analysis.

Methods:

parse(code: str) -> AST - Parse code string

parse_file(filepath: str) -> AST - Parse file

get_functions(tree: AST) -> List[Function] - Extract functions

get_imports(tree: AST) -> List[Import] - Extract imports

get_dependencies(tree: AST) -> Dict - Get all dependencies

visualize_dependencies(output_path: str) - Generate visualization

CodeTransformer
Transform and refactor code.

Methods:

rename_functions_to_snake_case(code: str) -> str

rename_variables(code: str, mapping: Dict) -> str

remove_unused_imports(code: str) -> str

apply_custom_transformation(code: str, rule: Rule) -> str

DependencyAnalyzer
Analyze dependencies between code modules.

Methods:

analyze_directory(path: str) -> Graph - Analyze all files in directory

get_dependency_graph() -> nx.Graph - Get dependency graph

find_circular_dependencies() -> List[Cycle] - Detect circular imports

export_graph(format: str) -> str - Export as JSON/GraphML/DOT

📁 Project Structure
text
code-weaver/
├── code_weaver/
│   ├── __init__.py
│   ├── analyzers/
│   │   ├── base.py
│   │   ├── python_analyzer.py
│   │   ├── javascript_analyzer.py
│   │   └── java_analyzer.py
│   ├── transformers/
│   │   ├── base.py
│   │   └── code_transformer.py
│   ├── visitors/
│   │   ├── base_visitor.py
│   │   └── dependency_visitor.py
│   └── analysis/
│       ├── dependency_analyzer.py
│       └── graph_builder.py
├── tests/
│   ├── test_analyzers.py
│   ├── test_transformers.py
│   └── fixtures/
├── examples/
│   ├── analyze_project.py
│   ├── transform_code.py
│   └── visualize_dependencies.py
├── docs/
│   ├── api.md
│   ├── guide.md
│   └── examples.md
├── requirements.txt
├── requirements-dev.txt
├── setup.py
└── README.md
📚 Examples
Example 1: Analyze a Directory
python
from code_weaver import CodeAnalyzer
from pathlib import Path

analyzer = CodeAnalyzer(language='python')

for py_file in Path('src/').glob('**/*.py'):
    tree = analyzer.parse_file(str(py_file))
    functions = analyzer.get_functions(tree)
    print(f"\n{py_file}:")
    for func in functions:
        print(f"  - {func.name}()")
Example 2: Find Unused Imports
python
from code_weaver import CodeAnalyzer

analyzer = CodeAnalyzer(language='python')
tree = analyzer.parse_file('app.py')

imports = analyzer.get_imports(tree)
used_names = analyzer.get_used_identifiers(tree)

unused = [imp for imp in imports if imp.name not in used_names]
print("Unused imports:")
for imp in unused:
    print(f"  - {imp.module}")
Example 3: Detect Circular Dependencies
python
from code_weaver.analysis import DependencyAnalyzer

analyzer = DependencyAnalyzer()
graph = analyzer.analyze_directory('src/')

cycles = analyzer.find_circular_dependencies()
if cycles:
    print("Circular dependencies found:")
    for cycle in cycles:
        print(f"  {' -> '.join(cycle)}")
else:
    print("No circular dependencies!")
Example 4: Transform Code
python
from code_weaver import CodeTransformer

transformer = CodeTransformer(language='python')

code = """
def MyFunction(x):
    return x * 2
"""

# Transform to snake_case
result = transformer.rename_functions_to_snake_case(code)
print(result)  # def my_function(x):
🔨 Development
Running Tests
bash
# Run all tests
pytest tests/

# Run with coverage
pytest --cov=code_weaver tests/

# Run specific test file
pytest tests/test_analyzers.py -v
Code Style
Follow PEP 8. Use the following tools:

bash
# Format code
black code_weaver/

# Check style
flake8 code_weaver/

# Type checking
mypy code_weaver/
Adding a New Language
Create analyzers/language_analyzer.py

Extend BaseAnalyzer

Implement language-specific parsing

Add tests in tests/

Update documentation

Example:

python
from code_weaver.analyzers.base import BaseAnalyzer

class RubyAnalyzer(BaseAnalyzer):
    def parse(self, code: str):
        # Parse Ruby code
        pass
    
    def get_functions(self, tree):
        # Extract functions from Ruby AST
        pass
Git Workflow
Fork and clone

Create feature branch: git checkout -b feature/description

Make changes and commit

Run tests: pytest

Push and create Pull Request

🐛 Troubleshooting
Import Errors
bash
# Reinstall package
pip install -e .

# Check installation
python -c "import code_weaver; print(code_weaver.__file__)"
Parser Errors
Ensure you're using the correct language identifier:

python
# Correct
analyzer = CodeAnalyzer(language='python')

# Check supported languages
from code_weaver import SUPPORTED_LANGUAGES
print(SUPPORTED_LANGUAGES)
Performance Issues
For large codebases, parse in batches:

python
from pathlib import Path
import multiprocessing

files = list(Path('src/').glob('**/*.py'))

with multiprocessing.Pool() as pool:
    results = pool.map(analyze_file, files)
Getting Help
Check Issues

Review Documentation

Ask questions in Discussions

See docs/ folder for guides

📄 License
MIT License - see LICENSE file for details

👤 Author
Sarath - @GitHub

🤝 Contributing
Contributions welcome! Areas we need help:

 Support for more languages (Go, Rust, etc.)

 Improved visualization tools

 Performance optimizations

 Additional transformation rules

 Documentation improvements

 Test coverage

See CONTRIBUTING.md for guidelines.

🙏 Acknowledgments
Students and learners using this project for education

Open source community contributors

[List any libraries/inspirations here]

📮 Support
📧 Issues & Discussions: GitHub Issues

💬 Feedback: Discussions

<div align="center">
Made with ❤️ for learning and development

⬆ back to top

</div>
