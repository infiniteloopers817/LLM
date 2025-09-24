# Create a simplified but comprehensive data flow diagram for the AI-powered multilingual document management system
diagram_code = """
flowchart TD
    %% External Actors
    ADMIN[Admin User]
    USER[Regular User]
    
    %% User Interface Layer
    LOGIN[Login Page + Language Selector]
    UPLOAD[Admin Upload Interface]
    SEARCH[User Search Interface]
    DISPLAY[Document Display<br/>Summary + Key Points]
    
    %% Authentication Layer
    AUTH{Authentication<br/>& Permissions}
    
    %% Backend Services Layer
    COMPRESS[Compression Service]
    AI_PROC[AI Document Processor]
    NLP[Multilingual NLP Engine]
    SEARCH_ENG[Search Engine]
    
    %% Database Layer
    DOC_DB[(Document Storage<br/>ZIP Format)]
    META_DB[(Metadata Database)]
    SEARCH_DB[(Search Index Database)]
    USER_DB[(User Management Database)]
    
    %% Admin Upload Flow
    ADMIN --> LOGIN
    LOGIN --> AUTH
    AUTH --> |Admin Access| UPLOAD
    UPLOAD --> COMPRESS
    COMPRESS --> |Store Compressed| DOC_DB
    COMPRESS --> |Store Metadata| META_DB
    
    %% User Search Flow
    USER --> LOGIN
    AUTH --> |User Access| SEARCH
    SEARCH --> SEARCH_ENG
    SEARCH_ENG --> SEARCH_DB
    SEARCH_ENG --> DOC_DB
    DOC_DB --> |Decompress| COMPRESS
    COMPRESS --> AI_PROC
    AI_PROC --> |Language Detection| NLP
    NLP --> |Generate Summary| DISPLAY
    DISPLAY --> USER
    
    %% Authentication Database Connection
    AUTH --> USER_DB
    
    %% Indexing & Metadata Updates
    AI_PROC --> |Update Metadata| META_DB
    NLP --> |Update Index| SEARCH_DB
    
    %% Styling for different layers
    classDef uiLayer fill:#B3E5EC,stroke:#1FB8CD,stroke-width:2px
    classDef authLayer fill:#FFCDD2,stroke:#DB4545,stroke-width:2px
    classDef serviceLayer fill:#A5D6A7,stroke:#2E8B57,stroke-width:2px
    classDef dbLayer fill:#FFEB8A,stroke:#D2BA4C,stroke-width:2px
    classDef userLayer fill:#9FA8B0,stroke:#5D878F,stroke-width:2px
    
    class LOGIN,UPLOAD,SEARCH,DISPLAY uiLayer
    class AUTH authLayer
    class COMPRESS,AI_PROC,NLP,SEARCH_ENG serviceLayer
    class DOC_DB,META_DB,SEARCH_DB,USER_DB dbLayer
    class ADMIN,USER userLayer
"""

# Create the mermaid diagram and save as both PNG and SVG
png_path, svg_path = create_mermaid_diagram(
    diagram_code, 
    png_filepath='ai_document_system_architecture.png',
    svg_filepath='ai_document_system_architecture.svg',
    width=1200,
    height=800
)

print(f"Updated data flow diagram saved as PNG: {png_path}")
print(f"Updated data flow diagram saved as SVG: {svg_path}")