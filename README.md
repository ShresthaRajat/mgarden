# mgarden

My digital garden: linked notes on cloud, security, DevOps and adjacent topics. Some are seedlings,
some are evergreen. Read it at [blog.shrestharajat.com](https://blog.shrestharajat.com).

Built with [Quartz 4](https://quartz.jzhao.xyz/) by [jackyzha0](https://github.com/jackyzha0/quartz),
released under the MIT licence ([LICENSE.txt](LICENSE.txt)). Notes live in `content/`.

## Preview locally

Needs Node 22.

```bash
npm ci
npx quartz build --serve
```

## Deployment

Each push to `master` runs `.github/workflows/deploy.yml`: it installs dependencies, builds the site with
`npx quartz build`, writes the `blog.shrestharajat.com` CNAME and publishes to GitHub Pages.
