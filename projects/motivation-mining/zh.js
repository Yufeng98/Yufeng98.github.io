/* Chinese reading notes, keyed by the permanent article anchors. The complete
 * English evidence and analyses remain available inside each card. */
window.motivationChinese = () => {
  const summaries = {
    "p-asplos_1982_radin_the_801_mi_d29cf0": "统计真实程序的指令分布和访存等待时间后，801 团队发现，给低频复杂指令增加硬件可能拖慢所有高频简单指令。",
    "p-hpca_1999_brooks_dynamicall_34efcd": "处理器能执行 64 位整数运算，但不少操作数只占很少几位。运行时识别所需位宽，可以少激活一部分电路或让多次运算共享数据通路。",
    "p-hpca_2001_brooks_dynamic_th_ec62c7": "偶尔出现的功耗峰值决定了整机的散热成本。先量出热点出现的频率和持续时间，再判断动态降温值得付出多少性能代价。",
    "p-asplos_2006_adams_a_comparis_aa8010": "x86 虚拟化加入硬件支持后，虚拟机切换和内存管理仍然很贵。逐项比较真实系统的成本，才能判断硬件辅助在哪些场景占优。",
    "p-isca_2006_donald_techniques_b6135a": "多核芯片温度分布不均。只看全芯片的平均温度，很难在局部过热时兼顾其他核心的性能。",
    "p-isca_2007_fan_power_prov_42f8bc": "数据中心按服务器铭牌功率配置供电，但各台机器很少同时达到峰值。长期观测整排机架的用电曲线，可以算出能多部署多少服务器。",
    "p-asplos_2009_meisner_powernap_e_1518f3": "服务器的空闲时段短而频繁，空闲功耗却很高。节能的关键在于进入和退出低功耗状态需要多长时间。",
    "p-asplos_2010_neelakantam_a_real_sys_c168de": "编译器能把推测执行交给硬件原子区。把原型放进商用二进制翻译系统，才能看出完整程序中的额外开销是否抵消局部收益。",
    "p-isca_2015_kanev_profiling__cab6e9": "在整个数据中心采样，许多服务都有取指和数据访问停顿。优化一个基准程序之前，先估算它对应的开销在整个机群里占多少。",
    "p-isca_2017_jouppi_in_datacen_f01a9e": "评估 TPU 时要看真实推理请求的延迟约束。满足响应时间要求的吞吐量，才能反映芯片在生产环境中的价值。",
    "p-isca_2018_maas_a_hardware_b1a125": "垃圾回收的对象遍历既要跟随指针，又要更新标记。先量化这两项成本，才能判断专用硬件能否缩短应用停顿。",
    "p-isca_2019_nagendra_asmdb_unde_8ae167": "大型服务的指令足迹很大。AsmDB 将前端停顿映射回具体汇编代码，找出反复造成指令缓存失效的代码布局。",
    "p-isca_2021_jouppi_ten_lesson_61af12": "TPUv4i 的设计来自前三代部署经验。业务模型和性能目标不断变化，下一代硬件该保留什么，要靠实际利用率来判断。",
    "p-micro_2022_khan_whisper_pr_26e30a": "数据中心的分支误预测有时集中在少量代码位置。Whisper 利用性能剖析识别这些位置，再改写相应的控制流。",
    "p-asplos_2022_weiner_tmo_transp_ff5407": "数据中心存在长期闲置的内存页，但应用对换页延迟的承受能力不同。TMO 根据运行中的压力反馈决定迁移多少数据。",
    "p-asplos_2023_li_pond_cxl_b_b76711": "云服务器分配给虚拟机的内存经常用不完。Pond 通过工作负载分析，权衡 CXL 内存池能回收的容量和远程访问开销。",
    "p-asplos_2023_shen_propeller__420299": "对大型服务，代码布局会影响取指效率。Propeller 把运行剖析结果带回链接阶段，让常一起执行的代码在地址上更接近。",
    "p-isca_2023_zhao_contiguita_e05aaf": "大页需要连续物理内存。长期运行的服务器究竟还能提供多大连续区域，要从真实分配历史和碎片情况中找答案。",
    "p-hpca_2024_hyun_pathfindin_209142": "商用存内处理器使架构评估有了实物依据。逐项测量本地执行、数据传输和同步，能看出下一代 PIM 最值得改进的部分。",
    "p-asplos_2025_unknown_metasapien_56a936": "神经渲染同时受画面质量和帧率约束。按硬件上真实节省的时间剪枝，并把渲染精度集中到视线焦点，可减少无效计算。",
    "p-hpca_2025_stojkovic_dynamollm__cf67da": "LLM 推理负载随时间波动，不同请求的响应目标也不同。DynamoLLM 研究如何动态调配机器和运行参数，在满足延迟要求时降低能耗。",
    "p-micro_1985_patt_critical_i_c18578": "HPS 把顺序指令流转换为可乱序执行的节点。关键是估算数据依赖、资源限制和顺序语义会吃掉多少并行收益。",
    "p-isca_1988_baer_on_the_inc_8812c3": "多级缓存要维持包含关系，需要付出容量和组织上的代价。研究先刻画哪些层级配置能够满足这一约束。",
    "p-isca_1989_przybylski_characteri_0dbf15": "增大一级缓存可能降低失效率，也可能拉长时钟周期。把访问时间和下一级失效代价放到同一模型里，才能比较不同层级的性能。",
    "p-isca_1991_chang_impact_an__ec5dac": "分支密集的非数值程序能提供多少指令并行性？IMPACT 联合设计编译器和多发射处理器，估计用可实现的硬件能获得多少收益。",
    "p-asplos_1991_lam_the_cache__6e0247": "分块算法即使在容量上能装入缓存，也可能发生冲突失效。块形状、访问顺序和缓存映射共同决定实际复用率。",
    "p-asplos_1991_wall_limits_of__a2115e": "逐步收紧分支预测、寄存器重命名和指令窗口等条件，可以看出理想指令级并行度中有多少能在真实机器上兑现。",
    "p-micro_1994_rau_iterative__e9ddfe": "循环的软件流水调度受资源和依赖下界约束。迭代式模调度从这些下界出发，寻找可行且间隔较短的安排。",
    "p-isca_1997_palacharla_complexity_f7ff9e": "加大发射宽度会让唤醒、选择和旁路逻辑更慢。把关键路径延迟纳入比较后，更多并行执行单元未必带来更短执行时间。",
    "p-micro_1999_reinman_fetch_dire_e4903c": "前端需要提前知道将访问哪些指令块。利用已有取指预测提供方向，能否让指令预取赶在需求访问之前完成？",
    "p-isca_2005_kumar_interconne_791f2b": "更多核心需要更多片上带宽。把互连面积、功耗和延迟算进去后，共享缓存与核心数量的最佳组合会发生变化。",
    "p-isca_2015_nowatzki_exploring__ed192c": "同一程序的各阶段对控制流和数据流的要求不同。比较两种执行模型在不同阶段的收益，也要计入切换成本。",
    "p-asplos_2017_cherupalli_determinin_6fccf3": "超低功耗设备不能只按处理器的理论最坏情况配置电源。利用应用自身的指令和路径约束，可以估算更贴近需求的峰值功耗与能量上界。",
    "p-hpca_2017_gaur_near_optim_067adb": "异构存储层级有多条带宽不同的访问路径。按各路径的实际服务能力划分访问，有助于避免一边拥塞、一边空闲。",
    "p-isca_2020_murali_architecti_8e2a12": "模块化离子阱计算机受操作时间、搬移开销和保真度共同约束。应把这些约束放到同一个模型里比较不同的模块与互连组织。",
    "p-isca_1992_yeh_alternativ_cf8fa3": "两级分支预测器可以在不同范围内共享历史和预测表。比较各种组合的容量与相互干扰，才能选出适合目标程序的结构。",
    "p-isca_1999_goldstein_piperench__5ef22e": "流媒体计算包含重复的数据流阶段。PipeRench 让不同阶段分时复用可重构资源，以支持超过芯片物理规模的流水线。",
    "p-micro_2003_kumar_single_isa_a3c4aa": "同一指令集下，简单核心和复杂核心适合不同的程序阶段。根据当前并行性选择核心，有机会降低功耗而少损失性能。",
    "p-isca_2003_sankaralinga_exploiting_69191f": "应用暴露的指令、线程和数据并行度各异。TRIPS 研究如何让一套执行资源适配多种并行模式。",
    "p-asplos_2012_ferdman_clearing_t_99556e": "横向扩展的云服务有大规模指令足迹和特殊的缓存行为。面向传统服务器负载设计的前端和末级缓存，需要重新评估。",
    "p-hpca_2012_raghavan_computatio_62f277": "交互任务常呈现短时间突发。利用散热系统的热惯性，可以在短时间内投入更多算力，再在空闲期降温。",
    "p-isca_2013_qadeer_convolutio_e17be1": "图像和视频处理中的多种算子都有局部邻域运算。提取这类共同结构，可以兼顾专用电路的能效和跨算子的灵活性。",
    "p-hpca_2013_sampson_sonic_mill_8cb43b": "三维超声成像需要同时处理大量传感器数据。把采集和计算电路分层堆叠，可缩短数据传输路径并提供更高并行度。",
    "p-asplos_2014_chen_diannao_a__ec34ec": "机器学习算子的算术结构和数据复用具有规律。DianNao 从存储组织与计算阵列两方面压缩执行代价。",
    "p-hpca_2015_ma_architectu_69c8fd": "环境供能设备会频繁断电。评估非易失处理器必须考虑保存状态、恢复执行及可用能量随时间变化的成本。",
    "p-micro_2016_ham_graphicion_f745f0": "图分析访问不规则、复用有限。Graphicionado 根据图算法中的顶点和边处理模式重新组织流水线与存储。",
    "p-hpca_2016_mahajan_tabla_a_un_b973fe": "多种统计学习任务共享计算结构。TABLA 从这些共同模式出发，用同一套模板生成面向不同任务的硬件。",
    "p-isca_2017_cherupalli_bespoke_pr_efecdd": "面积和功耗极受限时，通用处理器中许多功能永远不会被目标应用使用。按应用裁剪硬件能减少这部分固定开销。",
    "p-isca_2017_prabhakar_plasticine_af39b8": "常见并行程序反复使用映射、归约等模式。Plasticine 围绕这些模式组织计算与存储资源，让可重构硬件更容易利用并行性。",
    "p-asplos_2018_colin_the_capyba_6919cc": "传感器节点各任务的能量需求和供电条件都在变化。Capybara 让应用按任务调整储能配置，避免单一容量限制所有工作模式。",
    "p-isca_2019_leng_energy_eff_118232": "虚拟现实视频的完整视场远大于用户实际观看的区域。关注可见区域和转头时延，能重新界定处理与传输预算。",
    "p-asplos_2019_tzimpragos_boosted_ra_0e2e31": "有些分类任务只需要比较输入大小。直接用信号到达的先后次序进行判断，可以减少完整模数转换的能耗。",
    "p-asplos_2020_denby_orbital_ed_e86cda": "小卫星获取数据的速度可能超过下行链路容量。在轨处理必须同时考虑可用能量、星座协作和何时能与地面通信。",
    "p-hpca_2020_qin_sigma_a_sp_a937b1": "训练中的矩阵形状和稀疏分布变化很大。SIGMA 用灵活互连分配乘法和归约任务，减少固定阵列上的空闲资源。",
    "p-asplos_2022_jiang_jsonski_st_f6acad": "JSON 路径查询往往只关心文档中的少量字段。JSONSki 利用位并行操作跳过无关区段，减少逐字符解析。",
    "p-isca_2023_gu_gendp_a_fr_d94fab": "多种动态规划内核共享计算结构，但目标函数经常变化。GenDP 研究如何用一个可编程加速框架覆盖这些差异。",
    "p-isca_2023_sriram_scalo_an_a_d7c956": "多部位脑机接口必须在极小的功耗与通信预算内协同处理信号。SCALO 将它视为由多个专用计算节点组成的分布式系统。",
    "p-micro_2024_li_fusion_3d__c146fb": "边缘设备需要同时支持快速三维重建和实时渲染。Fusion-3D 把两阶段放在一起设计，以平衡带宽、计算精度和扩展成本。",
    "p-asplos_2025_unknown_h_houdini__a1e076": "复杂乱序核心的状态空间很大。硬件验证所需的不变量学习怎样才能随设计规模扩大，是 H-Houdini 关注的问题。",
    "p-isca_2025_li_h2_llm_har_6422b6": "低批量 LLM 推理的预填充和解码阶段需要不同的数据流。H2-LLM 联合探索异构芯片组织与数据映射，适应两类负载。",
    "p-micro_2025_raisiardali_flexing_ri_05fdd1": "极小型边缘设备很难承担通用硬件和定制开发的成本。按应用选择 RISC-V 指令子集，能缩小硬件规模并保留软件工具链。",
    "p-micro_1978_stritter_microprogr_801f4a": "在早期大规模集成电路的面积、引脚和连线限制下，微程序控制为单芯片实现 16 位处理器提供了可行路线。",
    "p-micro_1982_hennessy_mips_a_mic_ba09dc": "MIPS 重新划分编译器和硬件的职责，以简单的指令与流水线降低每条指令的执行成本。",
    "p-asplos_1987_colwell_a_vliw_arc_f63f12": "跨基本块寻找并行操作，可以扩大编译器的调度范围。VLIW 让处理器直接执行这些预先安排的操作组。",
    "p-asplos_1996_olukotun_the_case_f_a4e3eb": "超宽超标量核心中的集中调度结构越来越复杂。把芯片面积分给多个核心，可能更适合已经具有线程并行性的程序。",
    "p-hpca_2002_semeraro_energy_eff_aab888": "全局时钟受长连线延迟和时钟分发成本限制。划分独立时钟域后，各部分可以根据负载分别调节电压和频率。",
    "p-micro_2006_black_die_stacki_28abd6": "平面布局中的长连线和片外带宽限制处理器扩展。三维堆叠缩短了互连距离，也让高密度存储更接近逻辑电路。",
    "p-hpca_2008_chang_cmp_networ_ee40ff": "片上网格的远距离通信需要跨越多跳。叠加多频段射频互连，为远端节点提供了另一种低延迟通信路径。",
    "p-asplos_2011_porter_rethinking_4d1dad": "桌面应用需要隔离与兼容性，而每个应用独占完整虚拟机的代价很高。库操作系统把应用真正需要的系统服务放进隔离环境。",
    "p-asplos_2013_madhavapeddy_unikernels_54a11b": "云上的单用途虚拟机仍携带大量无关的系统功能。Unikernel 将应用和所需系统组件编译到精简的专用镜像中。",
    "p-asplos_2013_raghavan_computatio_e7ac99": "芯片散热能力限制持续运行的核心数量，但短时响应仍有优化空间。研究在软硬件平台上实测短时间集中运行的收益与温度变化。",
    "p-isca_2014_perais_eole_pavin_059e32": "值预测原本需要大量验证资源和寄存器端口。EOLE 调整预测与验证执行的位置，重新评估它的实现成本。",
    "p-isca_2014_putnam_a_reconfig_83a23b": "数据中心服务更新快，固定功能硬件难以跟进。可重构加速网络能在保留升级能力的同时分担服务器计算。",
    "p-hpca_2016_bojnordi_memristive_8554eb": "玻尔兹曼机的状态更新涉及大量通信。忆阻器阵列让存储和运算靠得更近，有机会减少更新过程中的数据搬移。",
    "p-isca_2016_magaki_asic_cloud_756192": "对规模大、长期重复且彼此独立的云任务，节省多少机器和电力才能抵消定制芯片的前期投入？",
    "p-isca_2020_wu_ugemm_unar_820b34": "一元编码可以降低部分算术电路的复杂度，但表示方法影响精度和执行时间。uGEMM 围绕矩阵乘法重新组合编码与运算。",
    "p-isca_2021_misra_cost_effic_6dc346": "浸没式冷却改变了服务器的散热条件。评估超频需要同时核算性能收益、耗电、负载适配性和可靠性。",
    "p-isca_2023_bleier_programmab_b0ae42": "传感器和应用的变化让可编程嗅觉计算重新受到关注。研究先刻画这一类工作负载，再讨论适合它的系统结构。",
    "p-asplos_2025_unknown_cxlfork_fa_ba2a10": "传统远程进程复制要序列化并搬移状态。CXL 支持跨节点共享内存后，可以重新设计远程 fork 及其冷启动路径。",
    "p-micro_2025_xu_llm_265_vi_1a0311": "LLM 的张量存储与传输成本不断上升。LLM.265 探索复用成熟的视频压缩机制来处理张量的冗余。",
    "p-isca_1993_herlihy_transactio_527906": "锁会把调度延迟传给等待线程，纯软件无锁实现又很复杂。事务内存让处理器直接判断一组并发访问能否一起提交。",
    "p-micro_2003_ernst_razor_a_lo_6c436a": "按最坏时序配置电压会浪费能量。Razor 通过检测和恢复实际时序错误，让处理器能更接近真实工作极限。",
    "p-isca_2015_karakostas_redundant__e2adcf": "大内存应用的工作集增长快于 TLB 覆盖范围。额外的映射形式能利用地址空间规律，减少关键路径上的页表遍历。",
    "p-asplos_2015_liu_ghostrider_fefbf6": "加密内存内容后，访问地址和时间仍可能泄露信息。GhostRider 研究编译器与硬件如何共同约束可见的访存行为。",
    "p-micro_2017_fu_an_experim_d00093": "超导量子处理器需要按精确时序执行操作。控制层如何把编译器指令转换为低延迟硬件动作，决定系统能否扩展。",
    "p-asplos_2020_smolyar_ioctl_cons_378a45": "线程在 NUMA 节点间迁移后，I/O 常常仍绑定原设备。重新设计操作系统和设备交互，可以减少长期的远程 DMA 开销。",
    "p-asplos_2021_landgraf_compiler_d_0e21d0": "FPGA 多租户部署需要暂停、恢复和迁移硬件任务。编译器可以在生成电路时加入系统管理所需的状态访问能力。",
    "p-hpca_2021_talati_prodigy_im_68547a": "多级间接访问让常规预取器看不到下一个地址。Prodigy 把软件掌握的依赖关系交给硬件，提前发起相关访存。",
    "p-asplos_2021_turner_neural_arc_df4300": "同一神经网络在不同编译变换下的性能差距很大。把网络架构与程序变换放入同一搜索空间，能更准确地评估硬件效率。",
    "p-hpca_2021_wang_stream_flo_a6e3b2": "流式访问具有可预测的规律，但传统缓存要等核心发来请求才行动。把部分控制留在缓存附近，可以减少往返通信。",
    "p-isca_2022_you_eyecod_eye_96c11c": "移动端眼动追踪受相机体积、传输和推理开销共同限制。EyeCoD 联合设计成像、算法和加速器，减少冗余数据。",
    "p-asplos_2023_he_a_generic__d1cb5e": "异步键值流的聚合需要处理多个键和到达顺序。把网络内聚合做成通用服务，需要给出端到端的正确性约束。",
    "p-asplos_2023_rivitti_ehdl_turni_4668bd": "网络速率持续提高，但软件开发者难以直接设计网卡流水线。eHDL 探索从已有 eBPF/XDP 程序自动生成硬件。",
    "p-asplos_2025_unknown_orion_a_fu_6843d3": "同态加密推理需要将高层神经网络映射到代价很高的计算原语。Orion 研究如何让框架自动完成这一映射。",
    "p-asplos_2025_unknown_xui_extend_3878f8": "用户态运行时需要低延迟处理抢占、定时器和 I/O。扩展用户中断接口，有助于降低异步通知的固定成本。",
    "p-isca_1990_jouppi_improving__bca93e": "小型直接映射缓存访问快，却容易重复冲突。增加一个很小的全相联缓冲区，可以接住刚被替换又很快要用的数据。",
    "p-micro_1991_yeh_two_level__45fe72": "单个分支的历史中可能存在重复模式。将分支历史和模式学习分成两级，可以捕捉简单计数器难以识别的规律。",
    "p-asplos_1992_pan_improving__eb51cc": "前一个分支的结果可能预示下一个分支的走向。利用分支之间的相关性，有机会消除仅看自身历史时的误预测。",
    "p-micro_1992_wolfe_executing__63f585": "压缩程序可以节省指令存储空间，但也给取指带来解码开销。嵌入式 RISC 处理器需要权衡这两项成本。",
    "p-isca_1995_tullsen_simultaneo_aee95e": "单线程很难持续填满宽发射处理器。同一周期从多个线程选取就绪指令，可以利用原本空闲的执行槽。",
    "p-asplos_1996_lipasti_value_loca_7697ca": "许多加载指令会重复读到相同数值。值的局部性为预测加载结果、提前执行相关指令提供了依据。",
    "p-micro_1996_lipasti_exceeding__bc28a1": "数据依赖限制了指令并行度。值预测允许使用者提前运行，收益取决于预测准确性和错误恢复代价。",
    "p-isca_1996_tullsen_exploiting_9050ca": "同时多线程增加了可选指令，也让多个线程竞争前端和队列。合理选择取指与发射对象决定能否兑现吞吐量收益。",
    "p-micro_1998_akkary_a_dynamic__2b36fb": "频繁分支和指令缓存失效让单一路径很难供给宽发射后端。动态多线程尝试从多条执行流并行提供指令。",
    "p-isca_1998_manne_pipeline_g_e76022": "在误预测路径上执行会消耗能量。利用预测可信度控制流水线继续推进的时机，能在功耗和停顿间做取舍。",
    "p-micro_1999_albonesi_selective__3514b4": "并非所有程序都需要缓存的全部相联度。按需求关闭部分缓存路，可以用少量失效率变化换取节能。",
    "p-asplos_2000_kubiatowicz_oceanstore_6a6e72": "全球范围的持久存储要适应节点失效、网络变化和管理域差异。OceanStore 将数据的长期可用性与特定机器解耦。",
    "p-hpca_2001_jimenez_dynamic_br_1aea3d": "长分支历史中只有部分位置与当前结果高度相关。感知机给历史位分配不同权重，让预测器利用更长的相关性。",
    "p-isca_2002_flautner_drowsy_cac_8467ec": "缓存里大量数据长时间没有访问，却一直消耗漏电功率。让空闲行进入保留数据的低功耗状态，可减少泄漏并控制唤醒代价。",
    "p-hpca_2003_mutlu_runahead_e_002338": "长延迟缓存失效会填满乱序窗口。提前运行后续指令并发出有用的预取请求，可以缓解等待，无须无限增大窗口。",
    "p-isca_2008_loh_3d_stacked_1569bc": "三维堆叠存储为多核处理器增加了带宽。片上组织和控制器如何利用这些新增通道，决定程序能否真正提速。",
    "p-hpca_2011_gratz_b_fetch_br_20eadc": "顺序核心很难提前暴露远处的访存请求。B-Fetch 利用分支预测给出的可能路径，为数据预取争取时间。",
    "p-micro_2011_loh_efficientl_be02d9": "大容量堆叠 DRAM 缓存若沿用小缓存块，标签访问和存储都很昂贵。设计重点是保留细粒度访问，同时控制元数据开销。",
    "p-asplos_2012_gordon_eli_bare_m_d0c511": "即使虚拟机直通设备，频繁中断仍会导致高昂的宿主机切换开销。ELI 将优化目标移到中断交付路径。",
    "p-micro_2012_khubaib_morphcore__330cba": "单线程性能和多线程吞吐量需要不同的执行资源。MorphCore 让同一个核心随线程并行度改变工作模式。",
    "p-isca_2014_campanoni_helix_rc_a_98efb7": "小型热点循环跨核并行后，通信和同步可能吞掉收益。HELIX-RC 通过编译器与微架构协同缩短这些依赖路径。",
    "p-hpca_2014_khan_improving__a774ad": "只有写入而很少再读的脏行会挤占缓存，迫使关键读取访问更慢的存储。区分读写复用有助于改善替换策略。",
    "p-isca_2016_gao_draf_a_low_5128ee": "查找表型 FPGA 的面积和功耗限制了服务器能容纳的加速能力。DRAF 探索以 DRAM 结构实现低功耗可重构计算。",
    "p-asplos_2017_calciu_black_box__1f2f77": "跨 NUMA 节点的争用会让并发数据结构难以扩展。研究希望用通用封装控制跨节点访问，减少逐个重写的工作。",
    "p-isca_2018_eckert_neural_cac_f20163": "神经网络执行中，权重和激活值的往返搬运很贵。Neural Cache 把位串行计算放入现有缓存阵列，利用其内部并行度。",
    "p-isca_2018_nguyen_nonblockin_823172": "DRAM 密度上升使刷新停顿变长。保持刷新要求的同时，让存储器继续服务不冲突的请求，可以减轻阻塞。",
    "p-asplos_2018_turakhia_darwin_a_g_c43fae": "Darwin 以长读长数据处理为例，讨论专用计算单元如何应对通用平台上耗时的计算内核。",
    "p-micro_2019_shao_simba_scal_079c15": "多芯粒模块让推理加速器得以扩展，也引入了芯粒间通信成本。Simba 研究计算分块和数据放置怎样影响扩展效率。",
    "p-asplos_2020_skarlatos_elastic_cu_b1b526": "多级页表遍历中的依赖会串行化内存请求。弹性布谷鸟页表尝试让多个可能的位置并行接受查询。",
    "p-asplos_2021_pismenny_autonomous_d6ce2c": "网卡卸载仍可能占用大量主机调度时间。研究关注网卡能否自主推进上层协议工作，并保留主机软件栈的灵活性。",
    "p-asplos_2021_ustiugov_benchmarki_d190d4": "无服务器函数从快照冷启动时，按需逐页恢复会拉长延迟。分析每次调用实际访问的页，有助于平衡启动时间和常驻内存。",
    "p-micro_2022_bera_hermes_acc_58b125": "即使配备较强的预取器，乱序处理器仍会等待部分片外加载。Hermes 预测哪些请求需要片外访问，以便更早发起。",
    "p-asplos_2023_wang_repcut_sup_0ede5d": "并行 RTL 仿真中的分区边界会产生大量同步。适度复制逻辑可以减少跨分区通信，使新增计算换来更大的总时间节省。",
    "p-isca_2024_bera_constable__57efb7": "值预测成功的加载仍会占用执行端口。Constable 识别地址和值都保持稳定的加载，研究何时能安全省去执行。",
    "p-asplos_2024_deshmukh_pdip_prior_1f1afa": "取指导向预取已经掩盖了部分缓存失效。PDIP 优先处理仍会阻塞前端的请求，使预取资源更集中。",
    "p-hpca_2024_jamet_a_two_leve_ba6da1": "论文题名涉及片外访问预测与自适应预取过滤。原始分析卡讨论的是 SSD 地址转换，与题名不符，请以论文原文为准。",
    "p-hpca_2024_jang_smart_infi_9bc09a": "LLM 训练将状态卸载到 SSD 后，优化器更新会占满主机互连。Smart-Infinity 把部分更新放到存储附近，减少往返传输。",
    "p-asplos_2024_ling_giantsan_e_759aab": "内存检查器若频繁读取保护元数据，运行成本会很高。GIANTSAN 关注如何通过段折叠提高元数据的覆盖密度。",
    "p-asplos_2024_liu_ngap_non_b_45b37a": "GPU 上的自动机逐字符推进时，线程容易空闲且反复访问相同数据。ngAP 研究如何减少等待并提高并行利用率。",
    "p-asplos_2025_cai_smoothe_di_5f0c24": "大型等价图中的表达式选择既要可扩展，也要能表示非线性成本。SmoothE 将提取过程改写为可微优化问题。",
    "p-micro_1996_jacobsen_assigning__8f0828": "如果少量低置信度分支包含大部分预测错误，处理器就可以把有限的纠错或推测控制资源用在这些位置。",
    "p-micro_1999_austin_diva_a_rel_3687f8": "深亚微米处理器的复杂逻辑难以穷尽验证。DIVA 在结果提交前增加简单检查机制，用于提高执行可靠性。",
    "p-isca_2007_bobba_performanc_c4f830": "事务内存的平均吞吐量会掩盖反复回滚等极端退化。研究这些异常执行有助于找出协议和调度策略的薄弱环节。",
    "p-isca_2007_wang_new_cache__273de5": "软件隔离无法自动阻止缓存共享带来的信息泄露。缓存设计还需要评估不同执行域之间的可观察干扰。",
    "p-asplos_2008_lu_learning_f_e7c5bf": "真实并发缺陷反复呈现哪些访问和顺序模式？用实际缺陷校准检测工具，可以减少对理想化错误模型的依赖。",
    "p-hpca_2009_reddi_voltage_em_46bf12": "供电电压的瞬时下跌常与特定执行模式有关。识别反复出现的先兆，可以让处理器在电压越界前调整行为。",
    "p-micro_2018_qureshi_ceaser_mit_818ed0": "共享缓存中的冲突规律可能泄露信息。CEASER 研究如何通过随机化映射和定期重映射改善隔离，并控制性能代价。",
    "p-isca_2018_ramrakhyani_synchroniz_c2c717": "为了避免罕见死锁而长期限制所有路由，会浪费网络资源。SPIN 从网络整体的同步推进条件重新讨论无死锁保证。",
    "p-isca_2019_skarlatos_microscope_8094c8": "微架构中的重复执行可能放大已有的侧信道风险。论文提醒防护机制还要覆盖重复执行引起的可观察状态。",
    "p-micro_2020_patel_bit_exact__3b8674": "片内纠错机制对外部系统往往不可见。研究将 DRAM 数据保持异常与纠错行为联系起来，讨论如何评估器件的可靠性。",
    "p-asplos_2021_evtyushkin_computing__aeb1d6": "仅跟踪架构状态的分析工具可能遗漏微架构行为。研究说明时序效应也应纳入执行模型和安全审查。",
    "p-asplos_2021_oberhauser_vsync_push_157e82": "弱内存模型下同步原语既要正确，又要避免多余的内存屏障。VSync 将正确性验证和优化纳入同一自动化流程。",
    "p-isca_2022_cook_there_s_al_d61928": "已观察到的信息泄露究竟来自哪个硬件机制？区分模型的预测能力与真实因果关系，能帮助防守方选对缓解措施。",
    "p-isca_2022_ravichandran_pacman_att_25f844": "指针认证与推测执行各有安全假设。论文研究两者组合时的保护边界，说明跨机制评估的重要性。",
    "p-isca_2023_luo_rowpress_a_d7f5f7": "DRAM 的读扰动受访问模式影响。RowPress 指出仅关注一类常见错误会低估可靠性风险。",
    "p-micro_2023_wikner_phantom_ex_73dda8": "部分预测错误在译码阶段就能被处理器识别。研究关注前端各阶段可见信息的差异及其安全影响。",
    "p-asplos_2023_xiao_hacky_race_e5899f": "限制软件计时接口后，处理器内部的并行行为仍可能暴露时间信息。研究讨论防御设计需要覆盖的计时来源。",
    "p-asplos_2000_berger_hoard_a_sc_12ae4c": "多线程内存分配器可能同时遭遇锁争用、伪共享和空间浪费。Hoard 研究如何在本地分配与全局回收之间平衡这些成本。",
    "p-hpca_2005_chandra_predicting_7d1481": "单独运行时的缓存失效率很难解释线程共置后的性能。把各线程的访问需求结合起来，才能估计相互干扰。",
    "p-micro_2006_qureshi_utility_ba_7ace81": "分给某个程序更多缓存空间，能减少多少失效？按额外容量带来的边际收益分区，可避免少数高流量程序挤占共享缓存。",
    "p-hpca_2010_kim_atlas_a_sc_a33bd0": "多个内存控制器只看各自队列，容易忽略线程在整个系统中已获服务的差异。ATLAS 研究跨控制器的协调调度。",
    "p-asplos_2013_delimitrou_paragon_qo_41d949": "异构数据中心的机器性能和共置干扰都在变化。Paragon 根据应用对这两类因素的敏感度选择部署位置。",
    "p-isca_2013_wassel_networks_o_d210a3": "多个安全域共享片上网络时，资源分配可能影响隔离。研究把安全约束写入网络设计并讨论可证明的性质。",
    "p-asplos_2016_fan_the_comput_a5d4ee": "单独一台机器短时提高功耗可能有利于响应时间，但多台同时这样做会争夺共享电力。博弈模型能刻画这种相互影响。",
    "p-asplos_2017_delimitrou_bolt_i_kno_01b89c": "云租户间的资源干扰既影响性能，也可能泄露邻居的负载特征。评估隔离水平时应同时关注服务质量和隐私。",
    "p-hpca_2019_margaritov_stretch_ba_f4cf4c": "同一 SMT 核心上混合运行延迟敏感服务和吞吐任务，容易发生资源争用。Stretch 研究如何守住延迟目标并利用剩余算力。",
    "p-micro_1996_ball_efficient__3fa076": "基本块或边的计数很难还原真正的热点路径。高效的路径剖析能为编译器提供更直接的优化依据。",
    "p-isca_2000_brooks_wattch_a_f_6b71a7": "架构探索阶段通常还没有完整电路。Wattch 用微架构事件建立功耗估计，让性能与能耗可以同时比较。",
    "p-hpca_2001_peh_a_delay_mo_03a6c6": "路由器延迟由多个流水阶段共同决定。先建模各阶段的时序约束，再研究推测执行能省下多少周期。",
    "p-asplos_2002_sherwood_automatica_d1af4b": "完整模拟大型程序代价过高。自动识别不同运行阶段并选择代表性片段，可以在有限时间内估计整体行为。",
    "p-micro_2002_wang_orion_a_po_ee12f1": "片上互连设计需要同时比较功耗和性能。Orion 将网络组织、流量和部件能耗联系起来。",
    "p-micro_2003_isci_runtime_po_cded46": "高端处理器运行不同程序时的功耗相差很大。在线监测方法需要以实测数据校准，才能用于动态控制。",
    "p-micro_2003_mukherjee_a_systemat_cf616b": "硬件位出错并不一定影响程序结果。架构脆弱性因子用于衡量某个部件中的错误在多大程度上会影响正确执行。",
    "p-isca_2003_skadron_temperatur_cc86de": "总功耗相近的设计可能有完全不同的局部热点。把空间分布和温度变化纳入模型，才能评估热管理策略。",
    "p-micro_2007_muralimanoha_optimizing_a858c5": "大型缓存中，连线和数据所在位置都会影响访问时间。CACTI 6.0 支持比较非均匀缓存组织与不同布线选择。",
    "p-isca_2012_satish_can_tradit_96c480": "普通开发者与专家实现之间的并行性能差距究竟由什么造成？逐项分析编程和调优工作，可找出工具链最能帮助的部分。",
    "p-asplos_2016_balkind_openpiton__892a6e": "多核系统研究需要能运行完整软件栈、验证并落地实现的平台。OpenPiton 提供可扩展的开放硬件基础，降低复现实验的门槛。",
    "p-isca_2018_karandikar_firesim_fp_38423d": "大规模系统逐周期仿真耗时极长。FireSim 使用云端 FPGA 加速仿真，使更大规模的配置可以接受细粒度评估。",
    "p-isca_2019_lee_cryogenic__ab2906": "低温环境会改变器件和存储的特性。需要适用该温区的体系结构模型，才能判断靠近存储端的设计是否有收益。",
    "p-asplos_2019_lehmann_wasabi_a_f_5ad937": "WebAssembly 缺少灵活的运行时分析工具。Wasabi 通过程序插桩提供通用接口，使不同分析可以共享基础设施。",
    "p-asplos_2021_di_fast_flexi_cbad42": "持久内存程序即使正常运行正确，也可能在意外中断后留下不一致状态。检测工具必须同时考虑执行速度和故障覆盖。",
    "p-asplos_2021_di_luna_exposing_c_6c9c59": "顺序执行模型难以发现乱序执行期间的缓存时序泄露。研究将相关微架构行为纳入符号分析，帮助开发者检查风险。",
    "p-micro_2021_xie_apollo_an__0cae91": "商用处理器需要细粒度功耗信息来支持快速控制。APOLLO 研究如何自动构建开销低、可随芯片复杂度扩展的在线模型。",
    "p-isca_2022_gupta_act_design_51b3bc": "系统的碳排放同时来自生产和使用。ACT 让架构师能比较硬件制造、用电效率和设备寿命之间的取舍。",
    "p-hpca_2022_tomesh_supermarq__35487d": "评估量子计算平台需要能随硬件规模变化的工作负载。SupermarQ 提供一组可扩展基准，便于比较不同系统的表现。",
    "p-micro_2022_xu_towards_de_170f9c": "高性能 RISC-V 处理器设计迭代快，验证和性能评估也必须跟上。敏捷开发流程把这些反馈提前到设计周期中。",
    "p-asplos_2023_levine_mc_mutants_b9300c": "一套测试即使全部通过，也未必能区分不同的内存一致性规范。引入有意修改过的规范可以衡量测试的辨别能力。",
    "p-micro_1985_patt_hps_a_new__9b0d26": "HPS 观察到程序局部存在尚未利用的并行性。重新组织指令的执行单位，有助于同时利用计算和访存带宽。",
    "p-isca_1994_kuskin_the_stanfo_f98a8a": "共享内存与消息传递分别需要一致性和通信支持。Stanford FLASH 研究如何在同一平台上降低两种机制的额外开销。",
    "p-micro_1996_rotenberg_trace_cach_4494e6": "每次只取一个静态基本块容易限制前端带宽。迹缓存把跨越多个分支的动态指令序列作为取指单位。",
    "p-micro_2000_zhang_a_permutat_ce405c": "DRAM 交错映射会影响行缓冲冲突。重新安排地址到存储体的映射，可以利用访问局部性并减少等待。",
    "p-isca_2001_fields_focusing_p_6b2d4a": "一条指令的延迟是否影响整体性能，取决于它是否位于动态关键路径。处理器可以据此分配稀缺资源。",
    "p-micro_2001_rajwar_speculativ_8f833f": "线程持有同一把锁，不一定意味着它们访问相同的数据。推测性锁省略让实际没有冲突的临界区并行推进。",
    "p-asplos_2002_rajwar_transactio_cc33b8": "软件用锁表达互斥关系，硬件可以把临界区视为事务，按实际冲突决定是否需要串行执行。",
    "p-hpca_2003_gassend_caches_and_1eed07": "大容量内存的完整性校验若每次都沿树回溯，代价很高。缓存可信的中间状态能缩短校验路径。",
    "p-isca_2003_martin_token_cohe_0b61ae": "监听协议要求互连排序，目录协议又可能增加一次绕行。令牌一致性把访问权限的正确性与请求传输方式分开处理。",
    "p-isca_2004_hammond_transactio_2500b2": "传统共享内存按缓存行维护复杂的一致性状态。把一段访存作为事务共同提交，为表达可见性和顺序提供了另一种粒度。",
    "p-asplos_2004_suh_secure_pro_c967e5": "只看数据值很难判断它来自哪里。动态信息流追踪为数据附加来源信息，帮助执行环境限制不可信输入的使用。",
    "p-isca_2007_marty_virtual_hi_396d56": "云服务器整合多个虚拟机时，统一的一致性层级会产生不必要的远程流量。虚拟层级让通信范围更贴合虚拟机边界。",
    "p-isca_2016_gandhi_agile_pagi_7055c0": "嵌套分页提高 TLB 失效成本，影子分页则增加页表更新成本。Agile Paging 研究如何根据访问类型组合两者。",
    "p-hpca_2018_zahedi_amdahl_s_l_3ef7b8": "数据中心分配处理器时，单看核心数忽略了应用扩展收益递减。全局分配还应考虑新增核心对各用户的实际价值。",
    "p-asplos_2019_davis_cheriabi_e_78726a": "POSIX C 运行时需要兼顾兼容性和指针安全。CheriABI 从指针的合法来源与最小权限出发，明确运行时必须保留的约束。",
    "p-micro_2019_yu_speculativ_d2bc13": "推测执行可能让尚未确认的数据产生可观察影响。STT 跟踪这类数据的传播，以限制不安全的信息流。",
    "p-asplos_2020_qiu_challengin_18cb30": "位流中的操作会引入跨位置依赖。研究以可验证的推测处理这些依赖，探索比单条 SIMD 指令更大粒度的并行性。",
    "p-isca_2020_skarlatos_babelfish__0f80b4": "容器可能各自保存相同的地址转换。BabelFish 研究如何在保留隔离边界的同时共享转换结果，减少重复工作。",
    "p-isca_2022_bhattacharyy_nvmr_non_v_137022": "无电池设备频繁断电，过度保存状态又会消耗有限能量。非易失内存重命名帮助区分哪些更新必须持久化。",
    "p-asplos_2022_mathur_a_tree_clo_06cc65": "并发事件的因果顺序通常只有少量变化。树时钟利用这一结构减少不必要的状态比较和复制。",
    "p-asplos_2023_gosakan_mosaic_pag_0d51cc": "大页依赖物理连续性，整理碎片又会拖慢应用。Mosaic Pages 研究怎样保留小页分配的灵活性，同时扩大 TLB 覆盖范围。",
    "p-micro_2023_kim_aurora_vir_6678e7": "多租户模型的资源需求变化快，线程与物理加速器的固定绑定却很昂贵。AuRORA 通过虚拟化让调度器能够动态调整分配。",
    "p-asplos_2023_narayan_going_beyo_58e5f8": "进程内隔离需要快速切换、低启动开销和兼容性。HFI 研究在硬件中加入哪些支持可以减轻软件边界检查的负担。",
    "p-asplos_2024_tunc_cssts_a_dy_d10d1c": "动态并发分析需要反复插入、删除和查询事件偏序。CSST 利用线程内的已知次序，让回溯无需重建全部状态。",
    "p-isca_2025_simner_precise_ex_b717f3": "在弱内存架构中，异常前后的访存行为可能改变软件可见的顺序。精确异常的定义必须明确跨越异常边界时的保证。"
  };
  const strategies = {
    A: ['先测清真实负载，再改机器', '在用户实际运行的程序中，什么决定了运行时间、能耗和服务质量？常用基准能反映这些开销吗？'],
    B: ['估算性能上限，把实现代价算进去', '理想情况下能获得多少收益？把结构限制、关键路径和实现开销纳入模型后，还能剩下多少？'],
    C: ['围绕新负载重新设计', '旧架构依赖哪些假设？在增长最快的新负载上，这些假设还有哪些成立？'],
    D: ['技术条件变化后，重新评估旧方案', '曾经让一个架构方案失去吸引力的限制，在今天的工艺、封装或软件条件下还存在吗？'],
    E: ['找出跨越软硬件边界的隐含依赖', '哪一层已经掌握了关键信息？为什么现有接口没有把它传给做决策的那一层？'],
    F: ['在瓶颈转移后寻找新的主要开销', '已有优化降低了原来的瓶颈后，端到端性能现在由什么决定？'],
    G: ['从反复出现的故障和异常追查原因', '哪些规律被平均值掩盖了，只有把失败和异常案例放在一起才能看清？'],
    H: ['分析共享资源造成的相互干扰', '哪些程序、租户或资源组合会引发相互干扰？这一影响如何从局部资源传递到整个系统？'],
    I: ['补齐评估、调试或搭建系统所需的工具', '缺少哪一种基准、检测器、实验平台、工具或方法，让研究者无法比较方案的真实代价和收益？'],
    J: ['重新选择控制、冲突或信任的基本单位', '接口暴露的基本单位与系统实际需要管理的对象有什么差异？换一种粒度能否更准确地描述问题？'],
    '⛓': ['研究脉络', '以下五组论文展示同一研究问题如何逐步演变。每条脉络由人工整理，起点是两种离线分析方法都认可、置信度较高的论文关联。']
  };
  const subtypes = {
    F1: ['旧指标趋于饱和，优化目标随之改变', '当命中率、IPC 或 FLOPS 接近上限，尾延迟、带宽或单次运算能耗可能更能反映端到端性能。'],
    F2: ['数据通路加速后，元数据或控制开销占主导', '数据处理变快后，调度、寻址、保护和任务编排等开销在总时间中的占比上升。'],
    F3: ['卸载或加速后，瓶颈移到另一环节', '将任务交给加速器、存内处理器、网卡或专用引擎后，主要成本可能转移到数据搬移、I/O 或任务编排。']
  };
  const tags = {
    'QoS': '服务质量', area: '面积', bandwidth: '带宽', carbon: '碳排放', cost: '成本',
    energy: '能耗', latency: '延迟', reliability: '可靠性', scalability: '可扩展性',
    security: '安全性', correctness: '正确性', operationalization: '工程落地',
    Roofline: 'Roofline 模型', amdahl: '阿姆达尔定律', cache_miss: '缓存失效',
    contention: '资源争用', critical_path: '关键路径', fault_model: '故障模型',
    marginal_utility: '边际效用', queueing: '排队', tail_latency: '尾延迟',
    threat_model: '威胁模型', top_down_microarch: '自顶向下微架构分析', working_set: '工作集',
    A_profile_real_dep: 'A 真实负载剖析', B_eval_curve: 'B 估算上限',
    C_recenter_class: 'C 适应新负载', D_reopen_rejected: 'D 重评旧方案',
    F1_chase_new_cost: 'F1 追踪新开销', J_reframe_unit: 'J 调整分析粒度'
  };
  const threads = {
    'thread-cache_hierarchy_associativity': ['多级缓存 → 相联度不足 → 片外访问延迟',
      'Przybylski（1989）从时钟周期出发，主张以容量较小、访问速度快的一级缓存搭配较慢的下级缓存。Jouppi（1990）关注小型直接映射缓存引入的冲突失效，以小型受害者缓存缓解这一问题。三十多年后，Bera 的 Hermes（2022）沿着同一思路，利用感知机预测乱序核心上仍需访问片外的加载。'],
    'thread-branch_prediction_to_trace_fetching': ['分支预测 → 按动态指令迹取指',
      'Pan（1992）指出密集分支是前端的重要瓶颈，并利用分支相关性降低误预测率。Rotenberg（1996）进一步改变取指粒度。处理器沿预测路径，跨越多个通常只有四五条指令的基本块取出动态指令迹，从而无需加深流水线就能提高取指带宽。'],
    'thread-critical_path_to_runahead': ['测量关键路径 → 提前执行',
      'Fields（2001）指出，在资源有限的乱序核心中，动态关键路径上的指令延迟决定 IPC。Mutlu（2003）把这一观察用于长延迟的二级缓存失效。提前执行让核心越过停顿位置发起有用的预取，缓解了对更大指令窗口的需求。'],
    'thread-scale_out_workloads_datacenter_frontend': ['横向扩展的云服务 → 数据中心的前端停顿',
      'Ferdman（2012）发现，面向横向扩展的服务在通用服务器上常受取指效率制约，增大末级缓存的帮助有限。Kanev（2015）在机群中测得应用把大量周期耗在前端。Nagendra 的 AsmDB（2019）进一步将指令缓存失效定位到少数几类代码结构。'],
    'thread-value_prediction_reopened': ['重评值预测 → 省去稳定的加载操作',
      'Perais 的 EOLE（2014）将验证移出乱序引擎，并按关键性分配物理寄存器文件端口，缓解了值预测的一项主要实现障碍。十年后，Bera 的 Constable（2024）进一步研究如何完全省去结果长期稳定的加载，同时改善性能和能效。']
  };

  const $ = selector => document.querySelector(selector);
  const each = (selector, fn) => document.querySelectorAll(selector).forEach(fn);
  document.documentElement.lang = 'zh-CN';
  document.title = $('.banner h1').textContent = '计算机体系结构获奖论文如何提出研究问题？';
  $('#sidebar').setAttribute('aria-label', '论文导航');
  $('.languages').setAttribute('aria-label', '语言');
  $('#sidebar h1').textContent = '论文选题分析';
  $('.sidebar-sub').textContent = '按发现研究问题的策略整理获奖论文';
  $('#filter').placeholder = '搜索题名、会议、作者、策略或关键词…';
  $('#filter').setAttribute('aria-label', '筛选论文');
  $('.sidebar-footer').textContent = '每篇论文按主要研究策略分组。可搜索英文题名、会议、年份、第一作者、研究策略或中文摘要。';
  each('.stat-label', (el, i) => { el.textContent = ['论文数', '学术会议', '发表年份', '奖项与荣誉'][i]; });
  $('.banner-stats > div:last-child .stat-value').textContent = '最佳论文 · 杰出论文 · Top Picks · 影响力论文 · 时间检验奖 · CACM 研究亮点';
  $('#strategies').setAttribute('aria-label', '研究策略概览');
  $('#strategies h2').textContent = '发现研究问题的十种策略（A–J）';
  each('.letter', el => {
    const info = strategies[el.textContent.trim()];
    if (info && el.nextSibling) el.nextSibling.textContent = info[0];
  });
  each('.core-q', el => {
    el.textContent = strategies[el.parentNode.querySelector('.letter').textContent][1];
  });
  each('.paper-count a, .subtype-count', el => {
    el.textContent = el.textContent.replace(' papers', ' 篇论文');
  });
  $('.subtype-legend-title').textContent = '三种瓶颈转移';
  $('.subtype-legend').setAttribute('aria-label', '策略 F 的子类');
  each('.subtype-legend li', el => {
    const sub = subtypes[el.querySelector('.subtype-badge').textContent];
    el.querySelector('.subtype-name').firstChild.nodeValue = sub[0] + ' ';
    el.querySelector('.subtype-def').textContent = sub[1];
  });
  each('.pdf-na', el => { el.textContent = '暂无 PDF'; });
  each('.seq-chip', el => {
    el.textContent = tags[el.textContent] || el.textContent.replace('_then_', ' → ');
  });
  each('.chip', el => {
    const key = el.textContent;
    if (tags[key]) el.textContent = tags[key];
    if (el.classList.contains('strategy')) {
      el.title = el.title.replace('Primary discovery strategy · confidence', '主要研究策略 · 置信度');
    } else if (subtypes[key]) el.title = subtypes[key][0];
    else if (el.classList.contains('axis')) el.title = '跨领域主题 · ' + el.textContent;
    else el.title = el.classList.contains('lens') ? '分析视角' : '瓶颈';
  });
  each('.thread-card', card => {
    const [title, text] = threads[card.id];
    card.querySelector('h3').textContent = title;
    card.querySelector('.thread-narrative').textContent = text;
    document.querySelector('[data-target="' + card.id + '"]').textContent = title;
    card.dataset.search += ' 研究脉络 ' + (title + ' ' + text).toLowerCase();
  });
  each('.paper-card', card => {
    const copy = summaries[card.id];
    if (!copy) return;
    const summary = document.createElement('p');
    summary.className = 'zh-summary';
    summary.textContent = copy;
    const detail = document.createElement('details');
    const label = document.createElement('summary');
    label.textContent = '展开英文分析、证据与研究思路';
    const body = card.querySelector('.paper-body');
    body.lang = 'en';
    card.querySelector('h3').lang = 'en';
    body.before(summary, detail);
    detail.append(label, body);
    card.dataset.search += ' ' + (copy + ' ' + card.querySelector('.chip-row').textContent).toLowerCase();
  });
  $('p.site-footer').textContent = '本页根据 artifacts/motivation_mining/analysis_index.jsonl 于 2026 年 4 月 22 日 14:20:42（UTC）生成。';
};
