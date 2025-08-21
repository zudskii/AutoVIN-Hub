const fs = require('fs');
const path = require('path');
const basePath = 'public/test'; // Change this to the base path of your images folders

// Function to check if a directory is empty
const isDirectoryEmpty = (dirPath) => {
    try {
        return fs.readdirSync(dirPath).length === 0;
    } catch (err) {
        if (err.code === 'ENOENT') {
            // Directory doesn't exist
            return true;
        }
        throw err;
    }
};

// Function to unlink a directory
const unlinkDirectory = (dirPath) => {
    try {
        fs.rmdirSync(dirPath);
        console.log(`Deleted directory: ${dirPath}`);
    } catch (err) {
        console.error(`Error deleting directory ${dirPath}: ${err}`);
    }
};

// Function to process each folder
const processFolders = () => {
    fs.readdirSync(basePath).forEach(folder => {
        const folderPath = path.join(basePath, folder);

        // Check if the folder is empty
        if (isDirectoryEmpty(folderPath)) {
            // If empty, unlink the folder
            unlinkDirectory(folderPath);
        }
    });
};

// Call the function to start the process
processFolders();