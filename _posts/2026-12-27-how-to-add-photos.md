---
published: false   # hidden sample; delete this line to show it
title: "Sample: how to add photos"
scene: mountains
summary: "Use your own photo at the top of a story, or pick one of five drawn views when you don't have one."
---

*This is a sample. Delete it when you've read it.*

Upload your picture to the `assets/photos` folder. Shrink it to about 2000 pixels wide first so pages load quickly.

## At the top of a story

Add these two lines to the block at the top of the file:

```
photo: /assets/photos/harbour.jpg
photo_description: "Fishing boats in the harbour at dawn"
```

With no photo, the story shows a drawn view instead. Set `scene` to `coast`, `mountains`, `desert`, `forest` or `city`.

## In the middle of a story

```
![Fishing boats at dawn](/assets/photos/harbour.jpg)
```
