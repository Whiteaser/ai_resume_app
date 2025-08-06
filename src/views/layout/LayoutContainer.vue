<template>
  <!-- 中间的内容 -->
  <router-view class="center"></router-view>

  <!-- 下方固定部分 -->
  <div class="bottom-navi">
    <el-menu
      active-text-color="red"
      :default-active="$route.path"
      mode="horizontal"
      class="menu"
      router
    >
      <!-- 首页 -->
      <el-menu-item index="/home" class="menu-item">
        <div class="bottom-navi-item">
          <el-icon class="icon">
            <HomeFilled />
          </el-icon>
          <span>首页</span>
        </div>
      </el-menu-item>

      <!-- 我的 -->
      <el-menu-item index="/user" class="menu-item">
        <div class="bottom-navi-item">
          <el-icon class="icon">
            <UserFilled />
          </el-icon>
          <span>我的</span>
        </div>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<script setup>
import { HomeFilled, UserFilled } from '@element-plus/icons-vue'
</script>

<style scoped>
.center {
  min-height: 86vh;
}

.bottom-navi {
  width: 100%;
  position: fixed;
  bottom: 0;
  left: 0;
  /* height: 8vh;
  line-height: 8vh; */
  /* height: 60px; */
  background-color: #fff;
  border-top: 1px solid rgb(238, 238, 238);
}

.menu {
  justify-content: space-around;
  align-items: center;
  padding: 0;
}

.icon {
  padding: 0;
  margin: 0;
}

.bottom-navi-item {
  display: flex;
  /* text-align: center; */
  align-items: center;
  /* justify-content: center; */
  flex-direction: column;
  padding: 0;
  margin: 0 0px;
}

.bottom-navi-item span {
  width: 100%;
  color: #000000;
  font-size: 12px;
  margin: 0;
  padding: 0;
  height: 20px;
  line-height: 20px;
}
</style>
