<template>
  <div class="swiper swiper-container">
    <div class="swiper-wrapper">
      <slot />
    </div>
    <div v-if="options.pagination" ref="pagination" class="swiper-pagination"></div>
  </div>
</template>

<script>
import Swiper from 'swiper'
import { A11y, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

export default {
  name: 'TravelSwiper',
  props: {
    options: {
      type: Object,
      required: true
    }
  },
  mounted () {
    const { pagination, ...options } = this.options
    this.slider = new Swiper(this.$el, {
      ...options,
      modules: [A11y, Pagination],
      pagination: pagination && { ...pagination, el: this.$refs.pagination }
    })
  },
  updated () {
    this.slider.update()
  },
  beforeDestroy () {
    this.slider.destroy()
  }
}
</script>
