<template>
  <el-dialog
    v-model:visible="visible"
    :title="title"
    width="100%"
    class="moduleDetail"
  >
    <el-form>
      <el-form-item :label="formLabel">
        <el-input v-model="inputValue"></el-input>
        <el-input v-model="inputValue"></el-input>
        <el-input v-model="inputValue"></el-input>
        <el-input v-model="inputValue"></el-input>
      </el-form-item>
    </el-form>
  </el-dialog>
</template>

<script setup>
import { ref, defineProps, watch, defineEmits } from 'vue'

const props = defineProps({
  title: String,
  formLabel: String,
  modelValue: Boolean // 控制Dialog的显示状态
})

const emit = defineEmits(['update:modelValue'])

const visible = ref(props.modelValue)
const inputValue = ref('')

// 监听外部prop modelValue的变化来更新内部的visible状态
watch(
  () => props.modelValue,
  (newVal) => {
    visible.value = newVal
  }
)

// 监听内部visible状态的变化，当Dialog关闭时向外部emit事件更新modelValue
watch(visible, (newVal) => {
  emit('update:modelValue', newVal)
})
</script>

<style scoped>
.moduleDetail {
  height: 500px;
  background-color: #333;
}
</style>
