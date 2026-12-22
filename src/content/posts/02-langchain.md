---
title: 知识卡 02 - LangChain 与 LangGraph
published: 2026-12-22
description: 'AI 方向高频知识卡整理：LangChain 与 LangGraph。'
image: './images/covers/langchain.avif'
tags:
  - 知识卡
  - AI
category: '知识卡'
draft: false
lang: 'zh-CN'
slug: ai-interview-02-langchain
series: 'AI 知识卡'
seriesOrder: 2
---

> 整理自 AI 方向高频知识卡，按主题拆成系列。本篇：LangChain 与 LangGraph。

LangChain & LangGraph

## 什么是 LangChain，它有哪些核心组件，在项目里起什么作用

LangChain 是一个面向 LLM 应用编排的开发框架，重点解决提示词组织、模型调用、工具调用、检索增强、输出解析和链式执行这些问题。常见组件有：

- Models：统一封装不同大模型的调用

- Prompts：管理提示词模板和变量注入

- Output Parsers：把模型输出转成结构化结果

- Tools：让模型可以调用外部能力

- Retrievers / VectorStores：接检索、向量库、RAG

- Chains：把多个步骤串起来

- Memory：管理对话上下文

在项目里，LangChain 更适合做线性流程、单次问答、RAG 链路、工具封装这类结构比较稳定的场景，优势是上手快、组件化强、开发效率高。

## 什么是 LangGraph，状态、节点、边、条件边分别是什么

LangGraph 是“面向 Agent 和复杂工作流的状态机框架”，适合处理多步骤、可分支、可循环、可恢复的流程。

**核心概念是**

- State：整个流程共享的数据上下文

- Node：一个执行步骤，可以是模型调用、工具执行、检索、判断逻辑

- Edge：节点之间的固定流转关系

- Conditional Edge：根据状态或节点输出决定下一步走向

如果说 LangChain 更像“链”，LangGraph 更像“图”。它适合复杂编排，支持分支、循环、重试、暂停和恢复。

在langgraph可以使用langchain的组件。

## LangChain 和 LangGraph 的区别是什么，分别适合什么场景

核心区别在于抽象层级和流程复杂度。

**LangChain 更偏**

- 线性流程

- 组件封装

- 快速搭 RAG、工具链、问答链

- 流程固定、分支少的场景

**LangGraph 更偏**

- 状态驱动

- 多分支、多轮决策

- Agent 工作流

- 需要循环、回退、重试、暂停恢复的场景

**适用关系**

- 简单链路优先 LangChain

- 复杂工作流、Agent 编排优先 LangGraph

比如灵犀智语如果偏单轮问答、工具链固定，用 LangChain 就够；如果问渠知源涉及多路检索、判断、反复修正、状态流转，那用 LangGraph 更合适。

## LangGraph 和 YAML 配置工作流有什么不同？

YAML 更适合“固定流程编排”，LangGraph 更适合“有状态的动态决策流程”。

## 怎么避免 LangGraph 死循环

防死循环一般会从几个层面做：

- 设置最大轮次

- 将改进结果/失败结果反馈给下次的处理

- 给模型明确退出条件（服务挂掉）

- 对工具失败设置兜底分支（拒答）

循环必须有边界，失败必须有出口。
