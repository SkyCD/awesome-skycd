<!-- Generated from catalog.yaml by .github/scripts/render-readme.mjs. CI refreshes this file; edit catalog.yaml instead. -->
# Awesome SkyCD

SkyCD plugins are distributed by their publishers as NuGet feeds described by a manifest. This list links to publisher-owned manifests; it does not host, mirror or review plugin binaries.

## Contents

- [AI Providers](#ai-providers)
- [Automatic translation plugins](#automatic-translation-plugins)
- [Feature plugins](#feature-plugins)
- [File format plugins](#file-format-plugins)
  - [Catalog formats](#catalog-formats)
  - [Exporter plugins](#exporter-plugins)
- [Filtering plugins](#filtering-plugins)
- [Internet source plugins](#internet-source-plugins)
- [Metadata plugins](#metadata-plugins)
- [Sample plugins](#sample-plugins)


## AI Providers

Connect AI services and make their configured models available to SkyCD plugins.

- [ACP AI Provider](https://github.com/SkyCD/SkyCD.Plugin.Ai.Acp) - Connects a configured Agent Client Protocol agent to AI media descriptions, translation, and content filtering.
- [OpenAI-Compatible AI](https://github.com/SkyCD/SkyCD.Plugin.Ai.OpenAiCompatible) - Connects an OpenAI-compatible endpoint to AI media descriptions, translation, and content filtering.


## Automatic translation plugins

Provide automatic translation methods that SkyCD plugins can use.

- [AI Translation](https://github.com/SkyCD/SkyCD.Plugin.AutoTranslation.AI) - Translates text using configured AI thinking models.
- [DeepL](https://github.com/SkyCD/SkyCD.Plugin.AutoTranslation.DeepL) - Provides automatic translation through DeepL.
- [Google Translate](https://github.com/SkyCD/SkyCD.Plugin.AutoTranslation.Google) - Provides automatic translation through Google Translate.
- [Microsoft Translator](https://github.com/SkyCD/SkyCD.Plugin.AutoTranslation.Microsoft) - Provides automatic translation through Microsoft Translator.


## Feature plugins

Small additions that make the app more pleasant to live in, like a built-in web browser opened from the Tools menu. They do not read files; they add a handy tool or a missing window to the interface.

- [Advanced Search](https://github.com/SkyCD/SkyCD.Plugin.Feature.AdvancedSearch) - Filters the catalog and reveals matches in the Contents view from a live search window.
- [GenDesc](https://github.com/SkyCD/SkyCD.Plugin.Feature.GenDesc) - Generates NFO files and formatted descriptions from editable catalog templates.
- [Loans](https://github.com/SkyCD/SkyCD.Plugin.Feature.Loans) - Tracks catalog loans and borrowers and imports and exports vCard contacts.
- [Locations](https://github.com/SkyCD/SkyCD.Plugin.Feature.Locations) - Manages storage locations and adds the location column and search field to catalogs.
- [MCP Server](https://github.com/SkyCD/SkyCD.Plugin.Feature.MCP) - Exposes selected SkyCD commands to Model Context Protocol clients through a local server.
- [Motion Detector](https://github.com/SkyCD/SkyCD.Plugin.Feature.MotionDetector) - Captures images and video when motion is detected in cameras, files, or network streams.
- [Software License Inventory](https://github.com/SkyCD/SkyCD.Plugin.Feature.LicenseInventory) - Imports, lists, and exports software license and subscription records.
- [Split Catalog](https://github.com/SkyCD/SkyCD.Plugin.Feature.Split) - Splits the open catalog into numbered part catalogs.
- [Tags](https://github.com/SkyCD/SkyCD.Plugin.Feature.Tags) - Manage reusable catalog tags and item assignments.
- [Web Browser](https://github.com/SkyCD/SkyCD.Plugin.Feature.WebBrowser) - Opens a built-in web browser.


## File format plugins

Open catalogs saved by other disk-cataloguing tools and other supported file formats in SkyCD. The same plugins save and export catalog formats, including playlists where supported, so an existing collection can be saved in the format another program expects.

### Catalog formats

Open and save catalogs and playlists in SkyCD and other cataloguing formats.

- [abeMeda Fileformats (readonly)](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.AbeMeda) - Opens abeMeda and NeoFinder catalogs.
- [Advanced Disk Catalog Fileformats (readonly)](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.AdvancedDiskCatalog) - Opens ElcomSoft Advanced Disk Catalog databases.
- [Basenji Fileformats (readonly)](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.Basenji) - Opens Basenji databases.
- [Broken X Disk Manager Fileformats](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.BrokenX) - Opens and saves Broken X databases.
- [Cathy Fileformats (readonly)](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.Cathy) - Opens Cathy catalogs.
- [CD Catalog Expert Fileformats](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.CDCatalogExpert) - Opens and saves CD Catalog Expert files.
- [CdCat Hyper Catalog Fileformats (readonly)](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.CDCat) - Opens CdCat catalogs.
- [CDCollect Fileformats](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.CDCollect) - Opens and saves CDCollect catalogs.
- [CDPlayer.ini Fileformats (readonly)](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.CDPlayer) - Opens CDPlayer.ini databases.
- [Disk Explorer Professional Fileformats](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.DiskExplorer) - Opens Disk Explorer catalogs and reports; saves XML reports.
- [DiskBase Fileformats (readonly)](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.DiskBase) - Opens DiskBase catalogs.
- [DiskCatalogMaker Fileformats (readonly)](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.DiskCatalogMaker) - Opens DiskCatalogMaker catalogs.
- [Easy Disk Catalog Maker Fileformats (readonly)](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.EasyDiskCatalog) - Opens Easy Disk Catalog databases.
- [GCstar Fileformats (readonly)](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.GCstar) - Opens GCstar collections.
- [Katalog Fileformats (readonly)](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.Katalog) - Opens Katalog collections.
- [Legacy SkyCD Formats](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.LegacySkyCD) - Opens and saves legacy SkyCD text and VB6 binary SCD catalogs.
- [Librer Fileformats (readonly)](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.Librer) - Opens Librer disk databases.
- [MyCatalogue Fileformats (readonly)](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.MyCatalogue) - Opens MyCatalogue databases.
- [Native SkyCD Format](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.NativeSkyCD) - Opens ASCD 1.0 and 2.0 catalogs and saves in 2.0.
- [Playlists](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.Playlist) - Reads and writes playlists.
- [SkyCD Compressed Text Format](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.CompressedTextSkyCD) - Opens and saves compressed SkyCD text catalogs (.cscd).
- [Smart CD Catalog PRO Fileformats (readonly)](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.SmartCDCatalogPro) - Opens Smart CD Catalog PRO files.
- [TAR Archive Index](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.Tar) - Lists TAR archive contents.
- [Tellico Fileformats (readonly)](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.Tellico) - Opens Tellico collections.
- [Virtual Volumes View Fileformats (readonly)](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.Vvv) - Opens Virtual Volumes View exports.
- [Where Is It? Fileformats (readonly)](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.WhereIsIt) - Opens Where Is It? reports.
- [WinCatalog Fileformats (readonly)](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.WinCatalog) - Opens WinCatalog databases.

### Exporter plugins

Export catalogs to document, database and data formats for use outside SkyCD.

- [CSV Catalog and List Export](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.Csv.Export) - Exports your whole catalog as hierarchical or flat-list CSV.
- [HTML Catalog Export](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.Html.Export) - Exports the catalog as a browsable HTML document.
- [JSON Catalog Export](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.Json.Export) - Exports the catalog in the SkyCD JSON format.
- [Markdown Catalog Export](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.Markdown.Export) - Exports the catalog as a Markdown document.
- [Microsoft Access List Export](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.Access.Export) - Exports your whole catalog to a Microsoft Access database.
- [Plain Text List Export](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.PlainText.Export) - Exports your whole catalog as aligned or tab-delimited text.
- [TOML Catalog Export](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.Toml.Export) - Exports the catalog in the SkyCD TOML format.
- [XML Catalog Export](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.Xml.Export) - Exports your whole catalog as hierarchical or flat-list XML.
- [YAML Catalog Export](https://github.com/SkyCD/SkyCD.Plugin.FileFormat.Yaml.Export) - Exports the catalog in the SkyCD YAML format.


## Filtering plugins

Apply rules to decide which files to include in a catalog during scans.

- [AI Content Filter](https://github.com/SkyCD/SkyCD.Plugin.Filter.AiContent) - Excludes files during scans based on a prompt evaluated by the selected AI backend.


## Internet source plugins

Connect to online accounts and remote storage to import their contents into SkyCD catalogs.

- [FTP Internet Source](https://github.com/SkyCD/SkyCD.Plugin.InternetSource.Ftp) - Catalogs files on FTP, FTPS and SFTP servers.
- [MAGIX Internet Source](https://github.com/SkyCD/SkyCD.Plugin.InternetSource.Magix) - Imports registered MAGIX products, serial numbers, installers, and manuals.
- [Purchase Inbox](https://github.com/SkyCD/SkyCD.Plugin.Feature.PurchaseInbox) - Imports software orders, invoices, and purchase links from selected IMAP folders.
- [SMB Internet Source](https://github.com/SkyCD/SkyCD.Plugin.InternetSource.Smb) - Catalogs files in shared folders on SMB network storage.
- [WebDAV Internet Source](https://github.com/SkyCD/SkyCD.Plugin.InternetSource.WebDav) - Browse and catalog files on WebDAV and secure WebDAV servers.


## Metadata plugins

Surface the details stored inside your files, such as tags, titles, authors, durations and dimensions. When a file can be shown, these plugins also draw a preview or thumbnail, so a folder of unknown files is easy to scan.

- [3D Model Metadata and Preview](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Models3D) - Shows 3D model details and a thumbnail.
- [AbiWord Document Metadata and Preview](https://github.com/SkyCD/SkyCD.Plugin.Metadata.AbiWord) - Reads AbiWord files without AbiWord installed.
- [AI Media Descriptions](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Ai) - Generates media descriptions using a configured SkyCD AI service.
- [AniDB Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.AniDb) - Looks anime entries up on AniDB and returns type, episodes, runtime, studio, staff and synopsis facts to description generators.
- [Anime News Network Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.AnimeNewsNetwork) - Looks anime entries up on the Anime News Network encyclopedia and returns type, episodes, runtime, studio, staff and synopsis facts to description generators.
- [Apple iWork Document Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.IWork) - Reads Pages, Numbers and Keynote details.
- [Archive Contents](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Archives) - Lists what is inside archives.
- [Audio Tags, Cover Art and Audio CDs](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Audio) - Reads audio tags, cover art and CD details.
- [Config File Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.ConfigFiles) - Extracts structure from configuration files and previews YAML and TOML.
- [Disk Images](https://github.com/SkyCD/SkyCD.Plugin.Metadata.DiskImages) - Lists files inside disk images.
- [eBook Metadata and Covers](https://github.com/SkyCD/SkyCD.Plugin.Metadata.EBook) - Reads e-book details and covers.
- [eComic Metadata and Covers](https://github.com/SkyCD/SkyCD.Plugin.Metadata.EComic) - Reads comic details and covers.
- [Email Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Email) - Reads email and mailbox details.
- [Executable File Facts and Icons](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Executable) - Reads version info and the program icon.
- [File Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.FileMetadata) - Reads tags, comments and ratings.
- [Font Metadata and Previews](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Fonts) - Shows font names and previews.
- [Game Engine Project and Asset Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.GameDev) - Reads game project and asset details.
- [HTML Document Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Html) - Reads page titles, metadata and text previews.
- [Image Preview and Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Image) - Shows dimensions, tags and previews.
- [IMDb Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Imdb) - Looks media entries up on IMDb and returns title, genre, year, runtime, cast and rating facts to description generators.
- [Jupyter Notebook Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Notebook) - Reads notebook details without running code.
- [Markdown Document Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Markdown) - Reads front matter, document structure and text previews.
- [Microsoft Office Document Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Office) - Reads Office document details.
- [Microsoft Works Document Metadata and Preview](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Works) - Reads Works documents and shows text.
- [MIME Type Detection](https://github.com/SkyCD/SkyCD.Plugin.Metadata.MimeTypeDetect) - Identifies specific media types from file signatures before other metadata plugins run.
- [MusicBrainz Music Lookup](https://github.com/SkyCD/SkyCD.Plugin.Metadata.MusicBrainz) - Matches scanned audio files against MusicBrainz recordings.
- [NFO Sidecar Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Nfo) - Reads IMDb, AniDB, and Anime News Network IDs from XML video sidecars.
- [Open Library Book Lookup](https://github.com/SkyCD/SkyCD.Plugin.Metadata.OpenLibrary) - Matches scanned ebooks and comics against Open Library works.
- [OpenOffice Document Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.OpenOffice) - Reads OpenDocument and OpenOffice details.
- [OpenSubtitles Video Lookup](https://github.com/SkyCD/SkyCD.Plugin.Metadata.OpenSubtitles) - Identifies videos by their OpenSubtitles release hash.
- [P2P File Hashes](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Hash) - Computes eD2k, TTH and SHA-256 hashes.
- [PDF Document Metadata and First-Page Previews](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Pdf) - Reads PDF details and renders first-page previews.
- [Plain Text Previews and Searchable Excerpts](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Text) - Indexes text excerpts and shows a preview.
- [Rich Text Format Document Metadata and Preview](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Rtf) - Reads RTF properties and previews the leading text.
- [Sequencer Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Sequencer) - Reads music projects and tracker files.
- [Video Metadata and Poster Frames](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Video) - Reads video details and poster frames.
- [Video Project Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.VideoProjects) - Reads Premiere, After Effects and Resolve projects.
- [Volume Serial Number](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Volume) - Records disk volume serial numbers.
- [Wikipedia Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Wikipedia) - Looks media entries up on Wikipedia through its public JSON APIs and returns title, summary and image facts to description generators.
- [WordPerfect Document Metadata and Preview](https://github.com/SkyCD/SkyCD.Plugin.Metadata.WordPerfect) - Reads WordPerfect documents and shows text.
- [XMP Sidecar Metadata](https://github.com/SkyCD/SkyCD.Plugin.Metadata.Xmp) - Reads keywords and ratings from XMP files.


## Sample plugins

Small reference plugins that show how the plugin API and interface contracts fit together, including an options page, a menu command and a blocking dialog. Read them before writing your own plugin, or copy one as a starting point.

- [Sample Configuration](https://github.com/SkyCD/SkyCD.Plugin.Sample.Config) - Shows an embedded options page.
- [Sample Menu](https://github.com/SkyCD/SkyCD.Plugin.Sample.Menu) - Shows a Tools menu command.
- [Sample Modal](https://github.com/SkyCD/SkyCD.Plugin.Sample.Modal) - Shows a blocking export dialog.


## How this list works

Every entry links to the publisher who makes the plugin. SkyCD reads that publisher's manifest, shows the plugin in its built-in browser, and installs it from the publisher's own NuGet feed. Nothing is hosted, mirrored or reviewed here, and a listing is not an endorsement of what a plugin does.

Publishers ship updates through their own feed, not through this list. The list changes only when a plugin is added, moves to a new manifest address, or is removed.

## Reading the list from an app

SkyCD and other clients read the same entries as JSON, published alongside this page:

```text
https://skycd.github.io/awesome-skycd/plugins.json
```

The response is an open, anonymous list of manifest URLs that matches the plugins shown here; an empty list is valid. How a plugin gets listed is described in [CONTRIBUTING.md](https://github.com/SkyCD/awesome-skycd/blob/main/CONTRIBUTING.md).

## Contributing

Read [CONTRIBUTING.md](https://github.com/SkyCD/awesome-skycd/blob/main/CONTRIBUTING.md) for inclusion criteria, the submission and review process, source moves, removal policy and the contribution checklist. Delisting affects only this list; it never uninstalls anything from a user's machine.
