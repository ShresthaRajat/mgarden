import { JSX } from "preact"

const OverflowList = ({
  children,
  ...props
}: JSX.HTMLAttributes<HTMLUListElement> & { id: string }) => {
  return (
    <ul {...props} class={[props.class, "overflow"].filter(Boolean).join(" ")} id={props.id}>
      {children}
      <li class="overflow-end" />
    </ul>
  )
}

let numLists = 0
export default () => {
  const id = `list-${numLists++}`

  return {
    OverflowList: (props: JSX.HTMLAttributes<HTMLUListElement>) => (
      <OverflowList {...props} id={id} />
    ),
    overflowListAfterDOMLoaded: `
document.addEventListener("nav", (e) => {
  const ul = document.getElementById("${id}")
  if (!ul) return

  // fade only while there is more list below; the trailing .overflow-end spacer does not count
  const update = () => {
    const spacer = ul.querySelector(":scope > .overflow-end")?.clientHeight ?? 0
    const hidden = ul.scrollHeight - ul.clientHeight - ul.scrollTop
    ul.classList.toggle("gradient-active", hidden > spacer + 1)
  }

  const resize = new ResizeObserver(update)
  resize.observe(ul)
  const mutation = new MutationObserver(update)
  mutation.observe(ul, { childList: true, subtree: true, attributes: true })
  ul.addEventListener("scroll", update, { passive: true })

  window.addCleanup(() => {
    resize.disconnect()
    mutation.disconnect()
    ul.removeEventListener("scroll", update)
  })
})
`,
  }
}
