import { onBeforeUnmount, onMounted } from 'vue'

export function usePageMeta(title, summary) {
  const homeTitle = document.title
  const description = document.querySelector('meta[name="description"]')
  const homeDescription = description.content

  onMounted(() => {
    document.title = title
    description.content = summary
  })
  onBeforeUnmount(() => {
    document.title = homeTitle
    description.content = homeDescription
  })
}
