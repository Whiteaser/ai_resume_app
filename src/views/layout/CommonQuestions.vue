<script setup>
import BackHeader from '@/components/BackHeader.vue'
</script>
<template>
  <back-header pageTitle="常见问题"></back-header>
  <div class="content">
    <p>
      <strong>1．</strong> 电脑端小程序用户填写信息后，请到手机端生成下载简历。
    </p>
    <p><strong>2．</strong> 先填写个人信息，然后再选择模板自动生成简历。</p>
    <p>
      <strong>3．</strong>
      如果复制黏贴的文字不显示或显示方框□。出现这类问题的，请手动输入文字，不要直接复制黏贴。
    </p>
    <p>
      <strong>4．</strong>
      默认简历时间排序为正序，可以通过点击时间按钮重新排序时间。
    </p>
    <p><strong>5．</strong> 所有模块名称和位置均可通过模块管理按钮重新设置。</p>
    <p>
      <strong>6．</strong>
      所有简历生成的均为A4纸张大小。如果超出一页，APP会自动分页。但是为了页面美观，当内容刚好超过一页不满两页时，自我评价部分可能会不显示，用户可以缩减内容至一页，或者增加内容至两页。
    </p>
    <p>
      <strong>7．</strong>
      简历可以下载到手机本地，也可以发送给微信或者QQ好友。付费用户可以无限制下载简历。
    </p>
    <p>
      <strong>8．</strong>
      账号注销后账号所有内容（含会员）都将被永久删除，不可恢复。
    </p>
  </div>
</template>

<style>
.content {
  font-family: Arial, sans-serif; /* 设置字体 */
  line-height: 1.6; /* 设置行高 */
  padding: 20px; /* 设置内边距 */
  font-size: small;
}

p {
  margin: 10px 0; /* 设置段落之间的间距 */
}

strong {
  color: #007bff; /* 设置强调文字颜色 */
}
</style>
