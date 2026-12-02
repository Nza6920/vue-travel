<template>
  <div class="wrapper">
    <travel-swiper :options="swiperOption" v-if="showSwiper">
      <!-- slides -->
      <div class="swiper-slide" v-for="item of list" :key="item.id">
        <img class="swiper-img" :src="item.imgUrl" :alt="item.id"/>
      </div>
    </travel-swiper>
  </div>
</template>
<script>
import TravelSwiper from 'common/TravelSwiper'

export default {
  components: { TravelSwiper },
  name: 'HomeSwiper',
  props: {
    list: Array
  },
  data () {
    return {
      swiperOption: {
        pagination: {},
        loop: true
      }
    }
  },
  computed: {
    showSwiper () {
      return this.list.length
    }
  }
}
</script>
<!-- lang: 语言 scoped: css作用域 -->
<!--  >>> 样式穿透 -->
<style lang="stylus" scoped>
  .wrapper >>> .swiper-pagination-bullet-active
    background #fff
  .wrapper
    overflow hidden
    width 100%
    height 0
    padding-bottom 29.25%
    background #eee

    .swiper-img
      width 100%
</style>
