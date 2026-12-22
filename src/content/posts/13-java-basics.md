---
title: 知识卡 13 - 其他技术基础（Java 方向）
published: 2026-12-22
description: 'AI 方向高频知识卡整理：其他技术基础（Java 方向）。'
image: './images/covers/java-basics.avif'
tags:
  - 知识卡
  - AI
category: '知识卡'
draft: false
lang: 'zh-CN'
slug: ai-interview-13-java-basics
series: 'AI 知识卡'
seriesOrder: 13
---

> 整理自 AI 方向高频知识卡，按主题拆成系列。本篇：其他技术基础（Java 方向）。

其他技术基础（Java智能体方向）

## Hash、哈希冲突和 HashMap 底层原理是什么

Hash 是把任意输入通过哈希函数映射成固定范围数值的过程。HashMap 通过 key 的哈希值定位数组下标，实现快速查找。

**HashMap 基本结构**

- 数组

- 链表

- 红黑树

**处理流程**

- 对 key 计算 hash

- 根据数组长度定位桶下标

- 桶为空时直接插入

- 桶不为空时比较 key

- 发生冲突时用链表或红黑树存储

- 元素过多时扩容并重新分布

**哈希冲突解决方式**

- 链地址法

- 开放寻址法

- 再哈希

- 扩容降低冲突概率

Java HashMap 在链表长度达到阈值且数组容量足够时，会把链表转成红黑树，提高极端冲突下的查询效率。

## 工厂设计模式是什么，常见设计模式有哪些

工厂模式用于封装对象创建过程，让调用方不直接依赖具体实现类。

**常见形式**

- 简单工厂：一个工厂方法根据参数创建不同对象

- 工厂方法：每类产品对应一个工厂

- 抽象工厂：创建一组相关对象

**适用场景**

- 对象创建逻辑复杂

- 需要根据配置或类型动态选择实现

- 希望调用方只依赖接口

**常见设计模式**

- 单例模式

- 工厂模式

- 策略模式

- 模板方法模式

- 观察者模式

- 代理模式

- 适配器模式

- 装饰器模式

## Python 如何实现单例模式

单例模式保证一个类在进程内只有一个实例。

常见实现方式：

```python
class Singleton:
    _instance = None

    def __new__(cls, *args, **kwargs):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
        return cls._instance
```

也可以用模块级对象、装饰器、元类实现。多线程场景下要加锁，避免并发创建多个实例。

## Spring Cloud 常见组件有哪些

Spring Cloud 是微服务生态组件集合，提供服务注册、配置、网关、调用、熔断、链路追踪等能力。

常见组件：

- Nacos / Eureka：服务注册与发现

- Config / Nacos Config：配置中心

- Gateway：API 网关

- OpenFeign：声明式 HTTP 调用

- LoadBalancer / Ribbon：客户端负载均衡

- Sentinel / Hystrix：限流、熔断、降级

- Sleuth / Micrometer Tracing：链路追踪

- Bus：配置刷新和事件广播

实际项目里常用 Nacos、Gateway、OpenFeign、Sentinel、配置中心和链路追踪。

## 常用 Spring 注解有哪些

常用注解：

- @SpringBootApplication：Spring Boot 启动入口

- @RestController：声明 REST 控制器

- @RequestMapping：定义请求路径

- @GetMapping / @PostMapping：定义 HTTP 方法

- @Service：声明业务层组件

- @Repository：声明持久层组件

- @Component：声明通用组件

- @Autowired / @Resource：依赖注入

- @Configuration：配置类

- @Bean：注册 Bean

- @Transactional：事务控制

- @Value：读取配置

- @ConfigurationProperties：绑定配置属性

## 微服务对接微信支付如何实现

**微信支付对接流程**

- 商户平台开户，获取商户号、应用 id、证书和密钥

- 后端封装统一支付服务

- 下单时生成商户订单号

- 调用微信支付预下单接口

- 前端拿到支付参数后调起支付

- 微信支付完成后回调后端通知地址

- 后端验签并校验订单金额、订单号和支付状态

- 更新本地订单状态

- 返回成功响应给微信

**关键点**

- 回调必须验签

- 支付通知要幂等

- 金额以服务端订单金额为准

- 订单状态用状态机控制

- 证书和密钥安全存储

- 支付、退款、回调都要记录日志

其他类
