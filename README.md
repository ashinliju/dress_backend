# Backend deployment

Product image files are served from `/uploads` and stored in the directory
configured by `UPLOADS_DIR`. Without that setting, the backend uses its local
`uploads` directory.

On Render, attach a persistent disk mounted at `/var/data` and set
`UPLOADS_DIR=/var/data/uploads` in the service environment. New uploads will
then survive backend redeploys and restarts. Files uploaded before the disk was
attached are not copied automatically; restore those files from a backup if
they are still available.
