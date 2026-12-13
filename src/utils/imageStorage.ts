
import { Directory, File, Paths } from "expo-file-system";

const artworkDirectory = new Directory(
    Paths.document,
    "artwork-images"
);

export function getLocalImageUri(
    artworkId: number
): string | null {
    const file = new File(
        artworkDirectory,
        `${artworkId}.jpg`
    );

    if (file.exists && file.size > 0) {
        return file.uri;
    }

    return null;

}

export async function downloadArtworkImage(
    artworkId: number,
    imageUrl: string | null
): Promise<string | null> {
    if (!imageUrl) {
        return null;
    }

    try {
        artworkDirectory.create({
            intermediates: true,
            idempotent: true,
        });

        const file = new File(
            artworkDirectory,
            `${artworkId}.jpg`
        );

        if (file.exists && file.size > 0) {
            return file.uri;
        }

        const downloadedFile = await File.downloadFileAsync(
            imageUrl,
            file,
            { idempotent: true }
        );

        return downloadedFile.uri;
    } catch (error) {
        console.error("Failed to download artwork image:", error);
        return null;
    }
}
