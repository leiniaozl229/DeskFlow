<script setup lang="ts">
/**
 * ProForm —— schema 驱动的 el-form，统一校验与布局。
 * 用于 SLA 规则、成员编辑、新建工单。字段类型：input/number/select/switch/textarea。
 */
import { reactive, watch, ref } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'

export interface FormField {
  prop: string
  label: string
  type?: 'input' | 'number' | 'select' | 'switch' | 'textarea'
  placeholder?: string
  options?: { label: string; value: string | number }[]
  required?: boolean
  span?: number
}

const props = withDefaults(
  defineProps<{ schema: FormField[]; modelValue: Record<string, unknown>; labelWidth?: string }>(),
  { labelWidth: '96px' },
)
const emit = defineEmits<{ 'update:modelValue': [Record<string, unknown>] }>()

const formRef = ref<FormInstance>()
const model = reactive<Record<string, any>>({ ...props.modelValue })

watch(
  () => props.modelValue,
  (v) => Object.assign(model, v),
  { deep: true },
)
watch(model, () => emit('update:modelValue', { ...model }), { deep: true })

const rules: FormRules = props.schema.reduce((acc, f) => {
  if (f.required) {
    acc[f.prop] = [{ required: true, message: `请填写${f.label}`, trigger: f.type === 'select' ? 'change' : 'blur' }]
  }
  return acc
}, {} as FormRules)

async function validate(): Promise<boolean> {
  if (!formRef.value) return true
  return formRef.value.validate().then(() => true).catch(() => false)
}
defineExpose({ validate, formRef })
</script>

<template>
  <el-form ref="formRef" :model="model" :rules="rules" :label-width="labelWidth" label-position="top">
    <el-row :gutter="16">
      <el-col v-for="f in schema" :key="f.prop" :span="f.span || 24">
        <el-form-item :label="f.label" :prop="f.prop">
          <el-select
            v-if="f.type === 'select'"
            v-model="model[f.prop]"
            :placeholder="f.placeholder || `请选择${f.label}`"
            style="width: 100%"
          >
            <el-option v-for="o in f.options" :key="String(o.value)" :label="o.label" :value="o.value" />
          </el-select>
          <el-switch v-else-if="f.type === 'switch'" v-model="model[f.prop]" />
          <el-input-number v-else-if="f.type === 'number'" v-model="model[f.prop]" :min="0" style="width: 100%" />
          <el-input
            v-else-if="f.type === 'textarea'"
            v-model="model[f.prop]"
            type="textarea"
            :rows="3"
            :placeholder="f.placeholder || `请输入${f.label}`"
          />
          <el-input v-else v-model="model[f.prop]" :placeholder="f.placeholder || `请输入${f.label}`" />
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>
