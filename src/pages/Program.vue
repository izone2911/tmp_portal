<template lang="pug">
.program
    Page(title="Point programs")
      Layout
        LayoutSection(v-for="(program, index) in pointPrograms" :key="index" variant="oneThird" sectioned)
          Card
            InlineStack(gap="200")
              Box(width="70%")  
                BlockStack(gap="300")
                    Text(as="h2" variant="headingSm") {{ program.title }}
                    Text(as="p") {{ program.description }}
                    Button(style="width: 100px" @click="navigate(program.href)") Set up
        LayoutSection(v-if="pointPrograms.length % 3 === 2" variant="oneThird" sectioned)
</template>

<script setup lang="ts">
import { useNavigate } from "@/uses/useNavigate";
import {
    Page,
    Layout,
    LayoutSection,
    Card,
    Text,
    Button,
    InlineStack,
    BlockStack,
    Box,
} from "@ownego/polaris-vue";

const { navigate } = useNavigate();
const pointPrograms = [
    {
        title: "Earn points",
        href: "/program/earning-program",
        description:
            "Set up how your customers can earn points when they interact with your brand.",
    },
    {
        title: "Redeem points",
        href: "redeem",
        description:
            "Set up how your customers can get rewards in exchange for points.",
    },
];
</script>