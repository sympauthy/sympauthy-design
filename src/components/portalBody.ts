import { computed, getCurrentInstance, onMounted, shallowRef, type Ref } from 'vue'

/**
 * The body of the document this component is drawn in, for a portal to open in. It is the page's in
 * every app. A component teleported into a frame would otherwise open its overlay on the page around
 * the frame, away from what opened it.
 */
export function usePortalBody() {
  const instance = getCurrentInstance()
  const body = shallowRef<HTMLElement | undefined>()

  onMounted(() => {
    body.value = instance?.proxy?.$el?.ownerDocument?.body
  })

  return body
}

/**
 * Whether a menu opening in [body] is modal. A modal menu locks the page's body whichever document it
 * opens in, and a frame on that page goes dead with it, the menu's own items included.
 */
export function usePortalModal(body: Ref<HTMLElement | undefined>) {
  return computed(() => !body.value || body.value.ownerDocument === document)
}
