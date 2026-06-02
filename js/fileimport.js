// JavaScript source code
(() => { "use strict";
    var defaultOptions = {
        mode: "file",
        suffix: ".json",
        startdir: "./",
    }

    var dirHandle;
    var handleDirImport = async function () {
        const files = await openFilePicker({ directory:false, accept: ['.json'] });
        //var files = getFiles(dirHandle);
        console.log(files);
    }

    async function getFiles(directory) {
        let filelist = [];
        for await (const entry of directory.values()) {
            if (entry.kind === "file" && entry.name.match(/\.json/)) {
                var paths = await dirHandle.resolve(entry);
                console.log(paths);
                filelist.push(entry);
            } else if (entry.kind === "directory") {
                filelist = filelist.concat(await getFiles(entry));
            }
        }
        console.log(paths,filelist);
        return filelist;
    }

    class CoreFeature {
        constructor() {
        }
        initializer() {
            console.log("FileDataImporter module initialized");
        }

    }

    class DataImporterRegistry {

    }
 
    class ModuleBinding extends DataImporterRegistry {


    }
    class Module extends CoreFeature {
        constructor() {

        }
    }

   class ImportFromFile extends CoreFeature {
        constructor() {
            super();
        }
    }

    class ImportFromFiles extends CoreFeature {
        constructor() {
            super();
        }
    }

    class ImportFromDir extends CoreFeature {
        constructor() {
            super();
        }
    }


    class DataImport extends ModuleBinding {
        registerModule(module) {

        }

        initializeElement(element) {
           if (typeof HTMLElement !== "undefined" && element instanceof HTMLElement) {
              this.element = element;
              return true;
           } else if (typeof element === "string") {
              this.element = document.querySelector(element);

                if (this.element) {
                    return true;
                } else {
                    console.error("DataImport Creation Error - no element found matching selector: ", element);
                    return false;
                }
           } else {
                 console.error("DataImport Creation Error - Invalid element provided:", element);
                 return false;
           }
        }

        constructor(element, options, modules) {
            super(element, options, modules );

            this.initializeElement(el);
        }
    }


    // modules/utils/filePicker.js

    async function openFilePicker({ multiple = true, directory = false, accept = [] } = {}) {
        // Modern File System Access API (if available)
        if (!window.showOpenFilePicker && !directory) {
            const handles = await window.showOpenFilePicker({
                multiple,
                types: accept.length
                    ? [{ description: 'Files', accept: { 'application/octet-stream': accept } }]
                    : undefined
            });

            const files = [];
            for (const handle of handles) {
                files.push(await handle.getFile());
            }
            return files;
        }

        // Directory picking (very browser-specific; you can expand this as needed)
        if (directory && window.showDirectoryPicker) {
            const dirHandle = await window.showDirectoryPicker();
            const files = [];
            for await (const entry of dirHandle.values()) {
                if (entry.kind === 'file') {
                    const file = await entry.getFile();
                    if (accept.length && !accept.some(ext => file.name.toLowerCase().endsWith(ext))) continue;
                    files.push(file);
                }
            }
            return files;
        }

        // Fallback: hidden <input type="file">
        return new Promise((resolve, reject) => {
            const input = document.createElement('input');
            input.type = 'file';
            input.multiple = multiple;
            if (directory) {
                input.webkitdirectory = true;
            }
            if (accept.length) {
                input.accept = accept.join(',');
            }

            input.style.display = 'none';
            document.body.appendChild(input);

            input.addEventListener('change', () => {
                const files = Array.from(input.files || []);
                document.body.removeChild(input);
                resolve(files);
            });

            input.addEventListener('cancel', () => {
                document.body.removeChild(input);
                reject(new DOMException('User cancelled', 'AbortError'));
            });

            input.click();
        });
    }


    var el = document.getElementById("loaddir-btn");
    el.addEventListener("click", handleDirImport);


})();

