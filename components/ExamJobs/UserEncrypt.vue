<template>
    <div>
        <a-row :gutter="16">
            <a-col :xs="24" :sm="24" :md="5" :lg="5" class="place-items-center">
                <component :is="encryptCheck ? LockOutlined : UnlockOutlined" class="encrypt-icon" :class="encryptCheck ? 'text-green-600' : 'text-amber-500'" />
                <br />
                <div>
                    <a-button class="flex items-center" type="primary" @click="encryptCheck = !encryptCheck">
                        <KeyOutlined class="mr-2" />{{ encryptCheck ? 'Decrypt' : 'Encrypt' }}</a-button>
                </div>
            </a-col>
            <a-col :xs="24" :sm="24" :md="19" :lg="19">
                <h1 class="text-lg">Encrypt User By Crypto (ตัวอย่างข้อมูล)</h1>
                <p>(ตัวอย่างนี้ เป็นตัวอย่างที่เข้ารหัสด้วย Secret Key มาก่อนแล้ว)</p>
                <a-divider class="m-2" />
                <p>Username: admin</p>
                <p>Role: admin</p>
                <p>Password: {{ encryptCheck ? 'fad08ca1637ac15dc20ea19dd6304a0b' : '123' }}</p>
            </a-col>
        </a-row>


    </div>
</template>

<script setup lang="ts">
import { KeyOutlined, LockOutlined, UnlockOutlined } from '@ant-design/icons-vue';
const encryptCheck = ref<boolean>(false);
</script>

<style scoped>
.encrypt-icon {
    font-size: 120px;
    margin: 8px 0 16px;
}
</style>