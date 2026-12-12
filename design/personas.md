
# Pocket Gallery - User Analysis

## 1. Project Overview

Pocket Gallery is a mobile application for exploring artworks
from the Cleveland Museum of Art. Users can search for artworks,
view details and save their favourite artworks.

The application focuses on accessibility, simplicity and
efficient mobile data usage.

## 2. Persona 1 - Raili

### Description
Raili has poor eyesight and needs an application that is
comfortable to read and easy to navigate.

### User Needs
- Large and readable text.
- High contrast between text and background.
- Large touch targets.
- Clear navigation and button labels.
- Screen reader support.

### Scenario
Raili wants to explore paintings at home. She increases the
text size, searches for paintings, opens an artwork and saves
it to her favourites without difficulty.

## 3. Persona 2 - Mikko

### Description
Mikko uses his phone in situations where the internet
connection is unreliable. He has limited mobile data and
often operates his phone with one hand.

### User Needs
- Reduced mobile data consumption.
- Access to saved artworks without internet.
- Easily reachable navigation controls.
- Clear network error messages.
- Control over loading additional results.

### Scenario
Mikko searches for artwork while travelling. He enables
data-saving mode, searches for paintings and saves an
interesting artwork. Later, he opens the saved artwork
without an internet connection.

## 4. User Journey

```mermaid
flowchart TD
    A[Open Pocket Gallery] --> B[Adjust settings if needed]
    B --> C[Enter search keyword]
    C --> D[View search results]
    D --> E[Select an artwork]
    E --> F[Read artwork details]
    F --> G[Save artwork]
    G --> H[Open favourites]
    H --> I[View saved artwork offline]
```

## 5. User Test Tasks

### T1 - Search and View Artwork
Task: Search for landscape paintings and open one result.

Success criteria:
- Search results are displayed.
- Artwork title, artist and image are visible when available.
- The selected artwork opens successfully.

### T2 - Accessible Reading
Task: Enable large text and high contrast, then open an artwork.

Success criteria:
- Text becomes larger and remains readable.
- Important controls remain visible and usable.
- No important information is clipped.

### T3 - Offline Favourites
Task: Save an artwork, restart the application, disable the
network and open the saved artwork.

Success criteria:
- The saved artwork survives the restart.
- Saved artwork information opens without internet.
- The application does not crash.

## 6. Proposed Design Goals

- Accessibility
- Simple navigation
- Consistent visual design
- Efficient resource usage
- Clear feedback
- Error prevention and recovery
- Offline availability
