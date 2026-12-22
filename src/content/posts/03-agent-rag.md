---
title: 知识卡 03 - Agent 与 RAG
published: 2026-12-22
description: 'AI 方向高频知识卡整理：Agent 与 RAG。'
image: './images/covers/agent-rag.avif'
tags:
  - 知识卡
  - AI
category: '知识卡'
draft: false
lang: 'zh-CN'
slug: ai-interview-03-agent-rag
series: 'AI 知识卡'
seriesOrder: 3
---

> 整理自 AI 方向高频知识卡，按主题拆成系列。本篇：Agent 与 RAG。

Agent 与 RAG

## 基础概念与架构

### Agent 是什么，和纯提示词、RAG、套壳大模型有什么区别

- Agent 是带有目标、规划、工具调用和状态管理能力的 LLM 应用。它能够围绕目标拆解任务、调用工具、读写状态，并根据执行结果继续决策。

- 纯提示词：只靠一轮输入输出，没有外部执行能力

- RAG：重点是检索增强回答，核心是找资料，复杂决策能力依赖额外流程编排

- 套壳大模型：只是把聊天界面接到模型上，没有完整执行闭环

成熟 Agent 的核心是模型、工具、状态、流程控制、记忆、校验和兜底。

### 一个成熟的 Agent 架构通常包含哪些部分

Agent=model+harness

**脑：LLM / ChatModel**

负责理解问题、推理下一步该做什么。

**手：Tools 工具**

Agent 可调用的外部能力，比如搜索、数据库、API、计算器、RAG 检索等。

**记忆：Memory / State**

保存上下文、历史对话、中间步骤或业务状态，让 Agent 能连续处理任务。

**流程：Agent Executor / Runtime**

负责执行循环：

接收任务 -> 调用模型思考 -> 选择工具 -> 执行工具 -> 观察结果 -> 再次决策 -> 输出答案。

### RAG 是什么，完整链路是什么

RAG 是 Retrieval-Augmented Generation，检索增强生成。它把外部知识库中的内容检索出来，作为上下文交给大模型生成答案。

完整链路包括文档解析、清洗、切分、向量化、索引入库、查询处理、召回、融合重排、上下文组装、答案生成和评测监控。

### 大模型为什么需要外挂知识库，RAG 和微调有什么区别

大模型外挂知识库用于补充时效性知识、私有领域知识和可追溯来源，也用于降低训练和微调成本。

RAG 主要解决外部知识接入问题，知识保存在数据库、向量库或文档库中，更新知识时更新知识库即可。

微调主要改变模型行为、表达风格、任务格式或垂直任务能力，知识和模式会进入模型参数，更新成本更高。

## 任务执行与流程编排

### Workflow、 ReAct和 Plan-and-Execute 有什么区别

ReAct、Workflow 和 Plan-and-Execute 是常见的 Agent 或工作流组织方式。

- ReAct：推理和行动交替进行，适合动态工具调用和逐步探索

- Workflow：预定义节点和边，适合确定性强、稳定性要求高的业务链路

- Plan-and-Execute：先生成任务计划，再逐步执行，适合较长任务和可拆解目标

ReAct 适合开放探索，Workflow 适合稳定生产流程，Plan-and-Execute 适合复杂长任务。

### ReAct 的结构是什么，action 的职责是什么

- ReAct 的价值在于让模型围绕“思考、查找、执行、观察”持续推进任务，也因此更依赖工具质量和循环控制。

ReAct 的基本结构：

- Thought：当前如何理解问题

- Action：决定调用哪个工具（比如查知识库、调接口、跑 SQL、做检索。）

- Observation：工具返回的结果

- 再进入下一轮 Thought

## 工具调用与能力封装

### Function Calling 是什么，执行机制是什么？

Function Calling 是让模型按约定格式选择并调用函数。模型本身不会执行外部函数，只会输出要调用的函数名和参数。

执行机制的本质是 装饰器 + 工具映射表

```python
tools = {}
def tool(func):
    tools[func.__name__] = {
        "function": func,
        "name": func.__name__,
        "description": func.__doc__,
        "parameters": func.__annotations__,
    }
    return func
```

使用：

```python
@tool
def add(a: int, b: int) -> int:
    """计算两个数的和"""
    return a + b
```

等价于把 add 注册进工具表：

```python
tools["add"] = add。
```

### Function Calling、MCP 和 Skill 有什么区别

- Function Calling：一次工具调用机制

- MCP：一组工具或资源的标准接入方式

- Skill：一类可复用的能力封装，而能力可以是各种形式可能是文本，可能是脚本、应用程序或者网络服务。

### 普通 HTTP 接口怎么包装成 MCP

常见步骤：

- 按能力拆分 HTTP 接口

- 为每个工具定义名称、描述、参数 schema 和返回结构

- 在服务端处理认证、超时、重试和错误

- 通过 MCP server 统一暴露工具

- 在客户端或 Agent 运行时加载 MCP 工具

这样模型侧看到的是标准化工具，接口细节由 MCP server 屏蔽。

服务发布端

import os

import httpx

from mcp.server.fastmcp import FastMCP

mcp = FastMCP(

"business-api",

stateless_http=True,

json_response=True,

)

BUSINESS_API_URL = os.getenv(

"BUSINESS_API_URL",

"http://127.0.0.1:8080",

)

@mcp.tool()

async def query_order(order_no: str) -> dict:

"""

根据订单号调用订单系统HTTP接口，查询订单详情。

"""

async with httpx.AsyncClient(

base_url=BUSINESS_API_URL,

timeout=10.0,

) as client:

response = await client.get(

f"/api/orders/{order_no}"

)

response.raise_for_status()

result = response.json()

return result["data"]

if __name__ == "__main__":

mcp.run(transport="streamable-http")

调用端

from langchain_mcp_adapters.client import MultiServerMCPClient

client = MultiServerMCPClient(

{

"business_api": {

"transport": "http",

"url": "http://127.0.0.1:8000/mcp",

}

}

)

tools = await client.get_tools()

agent = create_agent(

model=model,

tools=tools,

system_prompt=(

"你是订单客服。"

"查询具体订单时必须调用query_order工具，"

"不能编造订单信息。"

),

)

### 单个 Agent 挂载大量工具时，如何解决上下文超限和工具误调用

可以把大Agent拆成多个小Agent每个Agent只带自己的工具即可，然后通过意图识别路由的方式选择不同的Agent。

### 大模型无法稳定输出结构化 JSON 时如何解决

预定义好结构给大模型让模型做完型填空

部分官方模型支持json schema输出 ，注意配置

增加校验环节，校验如果不通过，把错误和上下重新发给模型让它改正。

## 记忆、上下文与输出控制

### Agent 记忆怎么设计，短期记忆和长期记忆分别解决什么问题

短期记忆：存储在对话状态对象中。

长期记忆：存储MongoDB或MySQL或向量存储。

- 短期记忆：保存当前对话窗口和最近几轮上下文，解决代词指代、条件延续和当前任务连续性

- 长期记忆：保存用户偏好、历史事实、长期画像和可复用知识，支持跨会话复用

### LangChain 中常见记忆类型有哪些

- ConversationBufferMemory：保存完整对话历史，简单直接，token 消耗高

- ConversationBufferWindowMemory：只保留最近 N 轮对话，适合控制上下文长度

- ConversationSummaryMemory：把历史对话压缩成摘要，适合长对话

- VectorStoreRetrieverMemory：把历史内容向量化，需要时按语义召回

- ConversationKnowledgeGraphMemory：抽取实体和关系，适合需要实体关系追踪的复杂对话

**选择方式**

- 短对话用 BufferMemory

- 多轮任务用 WindowMemory

- 长对话用 SummaryMemory

- 历史跨度大、需要按需召回用 VectorStoreRetrieverMemory 向量存储

- 需要关系推理和矛盾检测用 KnowledgeGraphMemory 图谱记忆（不推荐）

### token优化怎么做?

- 去除寒暄、重复内容和无效确认。通过改写问题完成。

- 控制获取历史对话数量，长期记忆通过向量总结，并向量召回。

- 优化提示词模板，减少无用冗余的词句。

- 在保证召回率的情况下优化topk测率 （风险）

- 利用FAQ和缓存 减少调用llm的次数

### 提示词如何管理和热更新

- 提示词放在变量或者缓存中，如果不在则从配置中读取。

- 通过页面控制台更新维护提示词

- 一旦更新数据库中的提示词，再失效缓存。

### 怎么避免幻觉、复读机和格式不稳定

**幻觉**

根据可能出现的原因进行排查

证据没有召回：检查RAG流程，排查证据丢失节点。

证据提供太多稀释真相：优化切片保留长度和个数

提示词约束力不足

模型能力不足

**复读机**

模型能力有关，现在的模型出现概率不高，如果小模型出现频繁，可以增加重复词检测，及时终止。

**格式不稳定**

利用官方模型的json格式选项

增加提示词约束，给出明确示例。

可以考虑增加结果的json校验，如果格式有问题退回重试。

## 文档解析与知识库建设

### PDF文档怎么用MinerU解析

MinerU可以本地部署，调用它的API，就可以将 PDF转为MD，文档中的图片也能提取出来。（以代码作为补充）

MinerU底层混合了OCR技术和VLM进行结合，OCR用于提取文字，VLM用于识别版面结构和元素。

### 文本为什么需要分块，Chunk 怎么设计

**为什么**

因为大模型的窗口有限，不能可能把全部知识库都交给大模型，让大模型去找。

而且太多的信息会稀释关键信息。

所以把知识切碎，然后从中找到关键的碎片交给大模型，来加工总结。

**怎么设计**

先按段落切

粒度控制，要考虑reranker的敏感长度，要考虑跨分片语义是否会丢失，最终要通过ragas评分进行微调。太长再按句子切，太短做合并。

每个切片要携带元数据和业务标签

表格内容要做线性化处理

### 常用向量数据库有哪些，怎么选

常用向量数据库和检索组件包括 Milvus、PGVector、Elasticsearch、Weaviate、Pinecone 和 Faiss。

- Milvus：适合大规模向量检索和企业级 RAG，实现了存算分离，分布式部署

- Qdrant: 适合中小型项目单点部署。

- Pinecode: 云服务，省心，不需要运维，对数据的安全不敏感可以考虑。

## 检索、召回与重排

### 什么是向量，维度和相似度怎么理解

- 向量：把一段文字变成一串数字，相当于文字的“语义坐标”。意思越接近，坐标越接近。

- 维度：这串数字的长度。例如 768 维，就是用 768 个数字描述语义特征。维度越高，表达通常越细致，但计算和存储成本也越高。

- 相似度：衡量两个向量有多接近。分数越高，表示两段文字的含义越相似。

## 评测与数据闭环

### RAGAS是什么，RAG 评估指标有哪些

RAGAS是用于评估RAG系统的开源评估框架，重点评估检索质量、生成质量以及答案和上下文的一致性。

**常见指标**

- Context Recall：标准相关内容是否被召回

- Context Precision：召回内容中有多少是真正相关的

- Answer Relevance：生成与用户问题的相关程度

- Faithfulness：答案是否忠实于给定上下文

- Answer Relevance：答案是否回答用户问题

RAG评估要同时看检索、重排和生成。只看最终回答准确率，定位不了是召回问题、排序问题还是生成问题。

### bad case 怎么收集、分析和优化

**线上环境**

- 收集通过用户交互动作：AI拒答，点击无帮助，转人工

- 模拟重跑问题，分析召回情况，根据日志追查流程，确定问题，进行修改。

**测试环境**

- 做RAGAS 测试根据评分，比如正确性、召回率低的评分作为bad case。

- 根据评分分析可能原因，追查各个环节的日志，确定问题，进行修改。

### 自动化评估怎么做，准确率怎么计算

准备问题集

基于RAGAS编写评估程序

运行评估程序，观察指标

找到base case进行分析优化

再次评估。

准确率 = 上下文中与期望答案相关的条数 / 总上下文条数

召回率 = 期望答案且被上下文覆盖到的事实点个数 / 期望答案的事实点个数

### 测试集怎么来

真实历史对话记录

专业业务人员编写

AI生成可用于自测

## 安全、性能与上线治理

### AI Agent 权限控制机制如何设计

- 需要知识管理平台有权限管理的能力，对知识单元实现对人员、角色、部门的权限分配。

- 用户在查询数据的时候，会对当前检索的问题与内容进行权限校验。

### Agent系统延迟高时如何优化

Agent 系统延迟优化要按链路拆分统计耗时，定位瓶颈后处理。

常见优化项：

- 模型调用：减少模型调用次数，充分使用缓存和FAQ，使用小模型路由，

- 工具调用：对慢工具设置超时和降级

- 上下文：优化历史消息、上下文的长度（谨慎）

- 交互体验：使用流式输出、 增加处理进度。

### 系统上线前如何判断符合生产要求，上线后如何迭代

上线前要看效果、稳定性、安全性和可观测性。

**上线标准**

- RAGAS评分

- TTFT 压测

- 任务完成率

**上线后迭代**

- 看板监控

- 复盘 bad case

- 更新知识库和测试集

## 多智能体协作与状态管理

### 什么是多智能体，什么场景下需要多智能体

多智能体是把复杂任务拆给多个角色化 Agent 协同完成。每个 Agent 负责自己擅长的一段，比如规划、检索、执行、审核、总结。

适合多智能体的场景：

- 职责不同：提示词定位不同

- 技能不同：各自的工具集

- 能力不同：需要不同能力级别的模型

- 进程不同：需要并行处理。

### 多智能体之间怎么通信，消息里通常包含什么

多智能体通信是在 Agent 之间传递结构化上下文。

常见消息字段：

- 当前任务目标

- 上游结论

- 关键中间结果

- 任务状态

- 置信度

- 下一步要求

- 错误信息

- 输出 schema

### 多智能体如何做任务规划、协调和编排

生产中常见的是“主控 + 流水线”，因为边界清晰，监控和调试更稳定。

主 Agent 通常负责理解目标、拆解任务、选择子 Agent、确定执行顺序、汇总结果和控制全局状态。子 Agent 负责执行明确范围内的专业任务。

### 多智能体和并发怎么考虑

拆分多线程, 也可以做多进程

状态隔离，不能出现并发写入同一状态的问题

超时等待处理，不能永久等待

结果汇总合并

### 多Agent如何做全局状态管理

核心共享状态，推荐交给主Agent或者某个专职Agent管理。其他子Agent只维护自己部分的状态。

### 子Agent故障如何隔离和降级

每个子Agent 应设置超时、重试、异常捕获和独立日志，失败不应阻断整个系统。

降级方式包括：

- 使用备用模型（如果调用模型超时）

- 简化工具链（绕过有问题的工具）

- 跳过非关键子任务

主 Agent 需要在全局状态中记录失败原因和降级结果。

### 多Agent系统如何监测和打破死循环

最大轮数、最大工具调用数。

增加退出策略
