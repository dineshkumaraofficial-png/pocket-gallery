
# Pocket Gallery

## Project Overview

Pocket Gallery is a mobile application that allows users to discover, explore and save artworks from the Cleveland Museum of Art collection.

The application provides a simple and accessible interface for exploring art and building a personal collection of favourite artworks.

## Features

- Search artworks using the museum API.
- View artwork images, titles, artists and creation dates.
- Read detailed artwork descriptions.
- Save artworks to a personal favourites collection.
- Remove artworks from favourites.
- Store favourites locally using SQLite.
- Access saved artwork information offline.
- Handle loading states, empty results and connection errors.
- Retry failed searches.

## Technologies Used

- React Native
- Expo
- Expo Router
- TypeScript
- SQLite (expo-sqlite)
- Cleveland Museum of Art Open Access API
- Git and GitHub

## Installation and Running

### Prerequisites

- Node.js
- npm
- Expo Go on a mobile device

### Installation

Clone the repository:

```bash
git clone https://github.com/dineshkumaraofficial-png/pocket-gallery.git
```

Navigate to the project folder:

```bash
cd pocket-gallery
```

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npx expo start
```

Scan the QR code using Expo Go or the iPhone camera.

## Project Structure

- `src/api/` - Artwork API integration
- `src/app/` - Application entry and layout
- `src/components/` - Reusable UI components
- `src/db/` - SQLite database and favourites operations
- `src/hooks/` - Artwork search and state management
- `src/screens/` - Application screens
- `design/` - User personas and wireframes

## User Interface

The application uses a consistent colour palette, readable typography, clear navigation and accessible button labels.

## Testing

Manual testing was performed on an iPhone using Expo Go.

| Test | Result |
| --- | --- |
| Save artwork to favourites | Passed |
| Remove artwork from favourites | Passed |
| Data persistence after reload | Passed |
| Empty favourites screen | Passed |
| Search with no results | Passed |
| Internet connection error | Passed |
| Offline favourites access | Passed |
| Internet connection recovery | Passed |

TypeScript validation was also completed successfully:

```bash
npx tsc --noEmit
```

## Offline Functionality

Saved artwork information is stored locally using SQLite.
Previously saved artworks can be accessed without an internet connection.

Artwork images may depend on the device image cache. Permanent offline image storage is not currently guaranteed.

## Data Source and Attribution

Artwork information and images are provided by the Cleveland Museum of Art Open Access API.

https://openaccess-api.clevelandart.org/

## Author

Dinesh Kumara

## License

See the LICENSE file for license information.
