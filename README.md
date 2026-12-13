
# Pocket Gallery

## Project Overview

Pocket Gallery is a mobile application that allows users to discover, explore and save artworks from the Cleveland Museum of Art collection.

The application provides a simple and accessible interface for exploring art and building a personal collection of favourite artworks, with offline access to saved artwork information and downloaded images.

## Features

- Search artworks using the museum API.
- View artwork images, titles, artists and creation dates.
- Read detailed artwork descriptions.
- Save artworks to a personal favourites collection.
- Remove artworks from favourites.
- Store favourites locally using SQLite and Drizzle ORM.
- Download artwork images into persistent device storage.
- Access saved artwork information and downloaded images offline.
- Display locally stored artwork thumbnails.
- Handle loading states, empty results and connection errors.
- Display friendly placeholders when images are unavailable.
- Retry failed searches.

## Technologies Used

- React Native
- Expo
- Expo Router
- TypeScript
- SQLite (expo-sqlite)
- Drizzle ORM
- Expo FileSystem (expo-file-system)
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

Connect the computer and mobile device to the same Wi-Fi network.

Scan the QR code using Expo Go or the iPhone camera.

On Windows PowerShell, npm.cmd and npx.cmd can be used if script execution restrictions prevent the standard commands from running.

## Application Usage

1. Open Pocket Gallery.
2. Search for an artist, artwork or subject.
3. Select an artwork to view its details.
4. Press Save to Favourites to save the artwork.
5. Open My Favourites to access the personal collection.
6. View saved artwork information and successfully downloaded images without an internet connection.
7. Use Remove from Favourites to remove an artwork from the collection.

## Project Structure

- `src/api/` - Artwork API integration
- `src/app/` - Application entry and layout
- `src/components/` - Reusable UI components
- `src/db/` - SQLite database, Drizzle schema and favourites operations
- `src/hooks/` - Artwork search and state management
- `src/screens/` - Application screens
- `src/utils/` - Persistent image storage utilities
- `design/` - User personas and wireframes

## User Interface

The application uses a consistent colour palette, readable typography, clear navigation and accessible button labels.

Loading indicators, feedback messages and image placeholders improve usability and provide feedback when content is unavailable.

## Local Data Storage

SQLite provides persistent local storage for favourite artwork information.

Drizzle ORM provides type-safe database operations for saving, retrieving, checking and removing favourite artworks.

Expo FileSystem is used to download artwork images and store them in the device's persistent Documents directory.

## Offline Functionality

When an artwork is saved to Favourites, the application stores its information locally and attempts to download its image into persistent device storage.

The application prioritises locally stored images when displaying artwork details and favourite thumbnails.

Downloaded images are reused for thumbnails to avoid storing duplicate image files.

Saved artwork information and successfully downloaded images can be accessed without an internet connection.

If an image is unavailable, the application displays a friendly placeholder.

## Testing

Manual testing was performed on a physical iPhone using Expo Go.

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
| Drizzle ORM database operations | Passed |
| Persistent image file verification | Passed |
| Offline artwork image display | Passed |
| Offline favourite thumbnail display | Passed |
| Image loading error handling | Passed |
| Offline artwork description display | Passed |
| Back navigation | Passed |

Persistent image storage was verified by checking local file paths and non-zero image file sizes in the Expo development logs.

TypeScript validation was also completed successfully:

```bash
npx tsc --noEmit
```

## Known Limitations

- An internet connection is required to search for new artworks.
- Artwork images must be successfully downloaded before they can be accessed offline.
- Favourites saved during earlier development versions may not contain locally downloaded images.
- Full-size downloaded artwork images are reused as thumbnails, which may increase memory usage.

## Data Source and Attribution

Artwork information and images are provided by the Cleveland Museum of Art Open Access API.

https://openaccess-api.clevelandart.org/

## Author

Dinesh Kumara

## License

See the LICENSE file for license information.

## Accessibility and User Preferences

- High contrast mode for improved readability.
- Data saver mode that prioritises smaller artwork images.
- User preferences stored locally using SQLite and Drizzle ORM.
- Full-screen artwork viewing mode.
- Scrollable layouts supporting large system font sizes.
- Accessibility labels for interactive elements.

## Final Testing Results

- TypeScript compilation: Passed.
- Offline artwork viewing: Passed for tested favourites.
- Settings persistence after restarting: Passed.
- High contrast mode: Tested.
- Data saver mode: Implemented and enabled successfully.
- Maximum system font size: Tested with layout improvements.
- Basic iOS VoiceOver announcements: Passed.
- Full-screen artwork viewing: Passed.

## Known Limitations

- Actual mobile data savings have not been quantitatively measured.
- Screen reader testing was limited to basic VoiceOver checks.
- Internet access is required to search for new artworks.
