/* Translate the survey and its data notes before chart.js renders the page.
 * Source titles, product names and citations are reproduced in their original language. */
(() => {
  const zh = new URLSearchParams(location.search).get('lang') === 'zh';
  const language = zh ? 'zh-CN' : 'en';
  const $ = selector => document.querySelector(selector);
  const nav = $('.chart-language');
  nav.querySelectorAll('a').forEach(link => {
    if (link.lang === language) {
      link.setAttribute('aria-current', 'page');
      link.removeAttribute('href');
    } else {
      const update = () => {
        const url = new URL(location.href);
        if (link.lang === 'en') url.searchParams.delete('lang');
        else url.searchParams.set('lang', 'zh');
        link.href = url.href;
      };
      update();
      window.addEventListener('hashchange', update);
    }
  });
  if (!zh) return;

  document.documentElement.lang = language;
  document.title = $('h1').textContent = 'AI 模型规模与硬件性能的增长趋势';
  $('meta[name="description"]').content = '交互图表对比前沿模型的参数量与单个加速器的算力、内存带宽、内存容量及互连带宽的增长速度。';
  nav.setAttribute('aria-label', '语言');
  $('#paper-link').textContent = '论文';
  $('a[href="#scaling"]').textContent = '查看交互图表';
  $('#intro h2').textContent = '关于这篇综述';
  const intro = $('#intro .lede');
  intro.replaceChildren(
    'AI 工作负载迅速增长，带动了数据中心的大规模投资。我们在综述（',
    intro.querySelector('a'),
    '）中把业界的 AI 加速器按架构分成四类，对比各类架构如何组织计算和存储。我们还研究了节点、机架和 Pod 内的纵向扩展互连如何支持集合通信。比较多代产品可以看到，随着算力提升，数据供给、执行调度、通信和部署设施也必须跟上。'
  );
  const implications = document.createElement('p');
  implications.className = 'lede';
  implications.textContent = '数据中心既要支持快速演变的模型和多样的负载，也要控制数据搬移与通信开销，并处理供电和散热问题。设计者在通用性和专用性之间的取舍，从单个加速器延伸到了整个数据中心。';
  const scope = document.createElement('p');
  scope.className = 'lede';
  scope.append('下图是综述图 2 的交互版。它将前沿模型的总参数量与单个加速器的稠密 FP16/BF16 算力、DRAM 带宽、DRAM 容量及纵向扩展互连带宽进行对比，并补充了');
  const repo = document.createElement('a');
  repo.href = 'https://github.com/Yufeng98/AI-datacenter';
  repo.textContent = '综述数据仓库';
  repo.target = '_blank';
  repo.rel = 'noopener';
  scope.append(repo, '收录的其他几代加速器。');
  intro.after(implications, scope);

  $('#scaling h2').textContent = '模型规模与加速器各项指标的增长对比';
  $('#scaling .muted').textContent = '各指标均以综述图 2 中该系列的第一个观测值为基准，纵轴采用对数刻度。图例中的百分比是当前筛选结果的年化增长率。悬停查看数值和来源，点击查看详情。可以滚动或拖动缩放图表，也可以按指标、厂商、产品状态和数据集筛选。';
  const groups = { metrics: '指标', vendors: '厂商', statuses: '状态', datasets: '数据集' };
  for (const [key, value] of Object.entries(groups)) {
    $('#filters [data-group="' + key + '"] summary').firstChild.nodeValue = value + ' ';
  }
  $('#labels-toggle').nextSibling.nodeValue = ' 显示数据标签';
  $('#reset-btn').textContent = '重置';
  $('#chart').setAttribute('aria-label', '按发布日期对比模型规模和加速器指标相对基准倍数的散点图');
  $('.chart-foot span:last-child').textContent = '空心标记表示规格尚未定型或即将发布的产品。';
  $('#detail').textContent = '点击数据点，查看产品名称、指标、备注和来源。';
  $('#method h2').textContent = '统计方法';
  const methods = [
    ['稠密 FP16/BF16 算力', '采用厂商公布的单个加速器稠密矩阵运算峰值，将一次融合乘加计为两次运算。稀疏算力和其他精度的算力均不折算为 FP16。只公布了 FP8 或 INT8 峰值的产品不计入这条曲线。'],
    ['DRAM 带宽和容量', '按实际销售的单个加速器（芯片或封装）统计。多数采用 HBM，使用 GDDR、LPDDR 或 DDR 的产品会另行标注。只有 SRAM 的设计不计入 DRAM 指标。晶圆级引擎与单个封装不宜直接比较，因此不计入算力指标。'],
    ['纵向扩展互连带宽', '采用厂商报告的单个加速器片间双向总带宽。对于仅提供单向带宽或以 Tbps 为单位的规格，每个数据点的备注中均记录了换算方式。'],
    ['模型规模', '统计全部参数。对于混合专家模型，计入所有专家的参数，包括当前 token 未激活的专家。'],
    ['归一化', '将数值除以综述图 2 中该系列的首个观测值。模型参数量以 GPT 为基准，算力、DRAM 带宽与容量以 TPU v2 为基准，互连带宽以 NVLink 2 为基准。筛选时基准保持不变，单选「综述图 2」即可复现原图及增长率。'],
    ['增长率', '沿用原图的方法，取当前筛选结果中各系列最早的观测值和最后一次创下新高的观测值，按两者间隔计算年化增长率。'],
  ];
  document.querySelectorAll('#method li').forEach((li, i) => {
    const [name, text] = methods[i];
    const label = document.createElement('strong');
    label.textContent = name;
    li.replaceChildren(label, '　' + text);
  });
  $('#data summary').textContent = '以表格查看当前数据点';
  $('#references summary').firstChild.nodeValue = '查看参考资料 ';
  $('#references p').textContent = '来源按首次引用顺序编号。当前数据点引用的条目会突出显示，其他条目以浅色显示。';
  $('#citation h2').textContent = '引用';
  $('#citation p').textContent = '如果使用了本综述或其中的数据，欢迎引用这篇论文。';
  const credits = $('.wrap > .muted p');
  credits.replaceChildren('图表使用 ', credits.querySelector('a'), ' 绘制。数据与图表版权归作者所有，厂商提供的图表版权归各自所有者。');

  const data = window.SCALING_DATA;
  if (!data) return;
  const metrics = {
    params_b: '模型参数量', bf16_tflops: '稠密 FP16/BF16 算力',
    hbm_tbps: 'DRAM 带宽', hbm_gb: 'DRAM 容量', scaleup_gbps: '纵向扩展互连带宽'
  };
  for (const metric of data.metrics) metric.label = metrics[metric.key] || metric.label;
  // Key each translation by the source text so a data refresh cannot silently
  // associate an old note with a different chip or measurement.
  const notes = {
    "Total parameter count derived from the released checkpoint configuration; the August 2024 beta announcement (https://x.ai/news/grok-2) does not state it.": "总参数量按公开的模型权重配置推算，2024 年 8 月的测试版公告（https://x.ai/news/grok-2）未披露该值。",
    "Per-GPU Rubin figures are marked preliminary and subject to change by NVIDIA.": "NVIDIA 将 Rubin 单卡数据标为初步规格，后续可能调整。",
    "~270B total derived from the released checkpoint configuration (h=8192, 64 layers, 8 experts); the August 2024 beta announcement does not state it.": "按公开权重配置（隐藏维度 8192、64 层、8 个专家）推算总参数约 270B，2024 年 8 月的测试版公告未披露该值。",
    "Llama 4 Behemoth, ~2T total parameters": "Llama 4 Behemoth 总参数约 2T。",
    "718B total parameters disclosed in the May 2025 technical report.": "2025 年 5 月的技术报告披露总参数为 718B。",
    "FP16 CUDA-core throughput (no Tensor Cores)": "CUDA 核心的 FP16 吞吐量，无 Tensor Core。",
    "FP16 Tensor Core, dense": "Tensor Core 的稠密 FP16 算力",
    "BF16, per chip (2 TensorCores)": "单芯片 BF16 算力（2 个 TensorCore）",
    "FP16 dense (Da Vinci 1.0, 32 AI cores)": "稠密 FP16 算力（达芬奇 1.0，32 个 AI 核心）",
    "BF16/FP16, per chip": "单芯片 BF16/FP16 算力",
    "FP16 packed-math (Vega 20), dense": "Vega 20 的 FP16 打包运算，按稠密算力统计。",
    "FP16 peak (400 TOPS INT8 at 75 W); figure from public/research/qualcomm/investigations/hw-architecture.yaml, chips file lists INT8 only": "FP16 峰值取自 public/research/qualcomm/investigations/hw-architecture.yaml。芯片文件仅列 INT8，在 75 W 下为 400 TOPS。",
    "FP16 dense (750 TOPS INT8) at 900 MHz, Samsung 14 nm; SRAM-only, no DRAM": "900 MHz 下的稠密 FP16 峰值（INT8 为 750 TOPS）。三星 14 nm 工艺，仅有 SRAM，无 DRAM。",
    "FP16 peak; SRAM-only (900 MB), streaming DDR4 is per IPU-M2000 system so no DRAM metric": "FP16 峰值，片上仅有 900 MB SRAM。用于流式访问的 DDR4 数据按 IPU-M2000 整机公布，未计入 DRAM 指标。",
    "dense FP16/BF16 Tensor Core; 624 is the sparse figure": "稠密 FP16/BF16 Tensor Core 算力。624 是稀疏算力。",
    "dense FP16 Matrix Core (BF16 is 92.3 TFLOPS on CDNA 1)": "Matrix Core 的稠密 FP16 算力。CDNA 1 的 BF16 算力为 92.3 TFLOPS。",
    "BF16, per chip (2 NeuronCore-v2)": "单芯片 BF16 算力（2 个 NeuronCore-v2）",
    "FP16 (XPU-R, 7nm); corpus row covers R200 (training) / R300 (inference) SKUs": "FP16 算力（XPU-R，7 nm）。资料库该条目涵盖训练用 R200 和推理用 R300。",
    "FP16 at 1.0 GHz (no BF16 support); 950/980 SKUs are clock bins of the same die": "1.0 GHz 下的 FP16 算力，不支持 BF16。950 和 980 是同一款裸片的不同频率档。",
    "BF16/CFP8 peak per Hot Chips 34 (corpus rejects a 362 figure from secondary coverage); no on-die DRAM, HBM lives on tile-level DIP cards": "BF16/CFP8 峰值取自 Hot Chips 34。资料库未采用二手资料的 362。裸片上无 DRAM，HBM 位于计算瓦片的 DIP 卡上。",
    "dense FP16/BF16 Matrix Core, whole package": "整个封装的稠密 FP16/BF16 Matrix Core 算力",
    "BF16, per chip": "单芯片 BF16 算力",
    "FP16 peak at 1.85 GHz (same microarchitecture as GC200, WoW power die); no DRAM metric": "1.85 GHz 下的 FP16 峰值。微架构与 GC200 相同，采用 WoW 供电裸片。无 DRAM 数据。",
    "FP16 dense peak": "稠密 FP16 峰值",
    "FP16 dense; no Huawei first-party datasheet in corpus": "稠密 FP16 算力。资料库未收录华为官方规格书。",
    "dense FP16/BF16 Tensor Core; 1979 sparse": "稠密 FP16/BF16 Tensor Core 算力，稀疏算力为 1979。",
    "FP16/BF16 GEMM peak": "FP16/BF16 矩阵乘法峰值",
    "FP16 (inference + video card, 7nm); HBM2E capacity and bandwidth not disclosed": "FP16 算力（推理与视频加速卡，7 nm）。HBM2E 容量和带宽未披露。",
    "FP16 (SG100 generation); 64 GB capacity is derived from an appliance figure, omitted": "SG100 一代的 FP16 算力。64 GB 容量由整机数据推算，未计入。",
    "BF16 dense, per RDU socket (dual-die package)": "每个 RDU 插槽的稠密 BF16 算力（双裸片封装）",
    "Hopper 4th-gen Tensor Core, dense; H200 SXM5 uses the same 132-SM GH100 die as H100, corpus states 989 for Hopper": "Hopper 第四代 Tensor Core 的稠密算力。H200 SXM5 和 H100 均使用含 132 个 SM 的 GH100 裸片。资料库将 Hopper 记为 989。",
    "0.8 POPS BF16 tensor peak (HC2024); sparsity qualifier not stated in corpus": "HC2024 报告 BF16 张量运算峰值 0.8 POPS，资料库未注明是否采用稀疏计算。",
    "BF16/FP16, per chip (8 NeuronCore-v3)": "单芯片 BF16/FP16 算力（8 个 NeuronCore-v3）",
    "dense FP16/BF16 Matrix Core; 2615 with structured sparsity": "稠密 FP16/BF16 Matrix Core 算力，采用结构化稀疏时为 2615。",
    "BF16 dense matrix, OAM HL-325L": "OAM HL-325L 的 BF16 稠密矩阵算力",
    "FP16/BF16 via TCE tensor cores (Chunxiao, TSMC 12nm); corpus records GA 2024": "春晓采用台积电 12 nm 工艺，通过 TCE 张量核心执行 FP16/BF16。资料库记载 2024 年正式上市。",
    "FP16; sidecar release window 2024-2025, 10k-card cluster lit 2025-02": "FP16 算力。补充资料将发布时间列为 2024–2025 年，万卡集群于 2025 年 2 月点亮。",
    "FP16/BF16 dense; CDNA3, 304 CUs (same compute as MI300X); corpus ~1.3 PFLOPS": "稠密 FP16/BF16 算力。CDNA 3 共 304 个 CU，算力与 MI300X 相同。资料库记为约 1.3 PFLOPS。",
    "dense FP16/BF16 Tensor Core; 4.5 PFLOPS sparse": "稠密 FP16/BF16 Tensor Core 算力，稀疏算力为 4.5 PFLOPS。",
    "BF16/FP16/TF32, per chip, from the AWS Trn3 UltraServer specification table": "单芯片 BF16/FP16/TF32 算力，取自 AWS Trn3 UltraServer 规格表。",
    "dense FP16/BF16 Tensor Core as listed in the survey's Table (Section 5)": "稠密 FP16/BF16 Tensor Core 算力，取自综述第 5 节表格。",
    "dense FP16/BF16 Matrix Core": "稠密 FP16/BF16 Matrix Core 算力",
    "FP16/BF16 GEMM peak; same physical die as MTIA v2 (binning/config), per ISCA 2025 and ISCA 2026 Table I": "FP16/BF16 矩阵乘法峰值。根据 ISCA 2025 和 ISCA 2026 的表 I，与 MTIA v2 使用同款裸片，分档或配置有所不同。",
    "FP16 only (no BF16 disclosed); dual-die matrix/tensor peak from the vendor spec table via The Next Platform": "仅有 FP16，未披露 BF16。双裸片矩阵或张量峰值取自 The Next Platform 转引的厂商规格表。",
    "FP16 only (no BF16 disclosed); matrix/tensor peak from the vendor spec table reproduced by The Next Platform": "仅有 FP16，未披露 BF16。矩阵或张量峰值取自 The Next Platform 转载的厂商规格表。",
    "dense FP16/BF16, preliminary": "稠密 FP16/BF16 算力，初步规格",
    "FP16/BF16 dense GEMM (1,120 TFLOP/s FP8)": "稠密 FP16/BF16 矩阵乘法算力（FP8 为 1,120 TFLOP/s）",
    "dense FP16/BF16 as listed on the AMD product page": "AMD 产品页公布的稠密 FP16/BF16 算力",
    "LPDDR4X, 4x64-bit, 136 GB/s": "LPDDR4X，4 路 64 位，136 GB/s",
    "dual-chip card; 307.2 GB/s per chip": "双芯片卡，每颗芯片 307.2 GB/s",
    "card-manual figure; a vendor spec table elsewhere gives 119.4 GB/s": "取自板卡手册。厂商另一份规格表给出 119.4 GB/s。",
    "per chip; n150 rated 192-336 GB/s, n300 ~336 GB/s per chip": "按单芯片计。n150 额定 192–336 GB/s，n300 每颗芯片约 336 GB/s。",
    "corpus writes ~800 GB/s": "资料库记为约 800 GB/s。",
    "LPDDR5, 176 GB/s": "LPDDR5，176 GB/s",
    "vendor states ~1 TB/s (approximate)": "厂商给出的近似值为 1 TB/s。",
    "LPDDR4X, 548 GB/s per card": "LPDDR4X，每卡 548 GB/s",
    "LPDDR5, 204.8 GB/s; FP16/BF16 peak not stated in corpus for v2": "LPDDR5，204.8 GB/s。资料库未列出 v2 的 FP16/BF16 峰值。",
    "MTLink 1.0 240 GB/s per GPU direction unstated, omitted": "MTLink 1.0 每 GPU 240 GB/s，未注明单向或双向，未计入。",
    "p100a variant is 448 GB/s": "p100a 变体为 448 GB/s。",
    "corpus ~6.0 TB/s": "资料库记为约 6.0 TB/s。",
    "LPDDR5, 204.8 GB/s": "LPDDR5，204.8 GB/s",
    "package aggregate; 1.2 TB/s per die": "封装总带宽，每个裸片 1.2 TB/s。",
    "FP16/BF16 peak not disclosed; 2 TB/s UnifiedBus direction unstated, omitted": "FP16/BF16 峰值未披露。UnifiedBus 的 2 TB/s 未注明单向或双向，未计入。",
    "chip spec; FP16/BF16 peak not disclosed; 2 TB/s UnifiedBus direction unstated, omitted": "取自芯片规格。FP16/BF16 峰值未披露。UnifiedBus 的 2 TB/s 未注明单向或双向，未计入。",
    "16 LPDDR5 channels at 6.4 Gbps": "16 路 LPDDR5，速率 6.4 Gbps",
    "HBM3E, read or write": "HBM3E，读或写",
    "HBM2, 4 stacks": "4 组 HBM2 堆栈",
    "DDR4, not HBM": "使用 DDR4，未采用 HBM。",
    "LPDDR4X, single AIC100 SoC": "单个 AIC100 SoC 的 LPDDR4X",
    "HBM2; corpus BF16 ~95 TFLOPS is approximate and bandwidth is not listed, both omitted": "HBM2。资料库的 BF16 算力约 95 TFLOPS，带宽未列出，两者均未计入。",
    "HBM2 (Baidu-era part, Samsung 14nm); corpus FP16 ~64 TFLOPS is approximate and absent from its Hot Chips spec list, omitted": "HBM2（百度时期的产品，三星 14 nm）。资料库中 FP16 约 64 TFLOPS 为估计值，Hot Chips 规格清单未列出该项，故未计入。",
    "HBM2 (DTU 1.0, GF 12LP); corpus bandwidth ~512 GB/s approximate, omitted; FP16/BF16 not listed": "HBM2（DTU 1.0，GF 12LP）。资料库带宽约 512 GB/s 为估计值，未计入。未列出 FP16/BF16。",
    "HBM2; hw file's 256 TFLOPS FP16 conflicts with sidecar (256 INT16 TOPS, no FP16 figure), omitted": "HBM2。硬件文件记为 256 TFLOPS FP16，补充资料记为 256 TOPS INT16 且未列 FP16。两者冲突，故未计入。",
    "HBM2 (TSMC 7nm, CoWoS); corpus FP16 and bandwidth figures are estimates, omitted": "HBM2（台积电 7 nm，CoWoS）。资料库的 FP16 和带宽均为估计值，未计入。",
    "HBM2e x4 (DTU 2.0 training, 9-die MCM); FP16/BF16 not listed (TF32 160 TFLOPS)": "4 组 HBM2e 堆栈（训练用 DTU 2.0，9 裸片 MCM）。未列 FP16/BF16，TF32 为 160 TFLOPS。",
    "LPDDR5; dual-chip card (2 x Siyuan 370 via MLU-Link), 24 GB per chip; corpus FP16 ~96 TFLOPS is inferred, omitted": "LPDDR5。双芯片卡用 MLU-Link 连接两颗思元 370，每颗 24 GB。资料库的 FP16 约 96 TFLOPS 为推算值，未计入。",
    "memory type and bandwidth not disclosed; launch spec (a 16 GB SKU = 2 dies x 8 GB also exists); INT8-only peak (>200 TOPS)": "未披露内存类型和带宽。采用首发规格，另有 16 GB 版本（2 个裸片，每个 8 GB）。仅披露 INT8 峰值，超过 200 TOPS。",
    "LPDDR4x per chip; bandwidth figure in the corpus is marked estimated and is omitted": "单芯片 LPDDR4X。资料库将带宽标为估计值，未计入。",
    "GDDR6, per chip; n300 board carries 2 chips (24 GB per board)": "单芯片 GDDR6。n300 板卡含两颗芯片，每卡 24 GB。",
    "HBM2e, 6 stacks; corpus BF16 ~432 TFLOPS is approximate, omitted": "6 组 HBM2e 堆栈。资料库的 BF16 约 432 TFLOPS 为估计值，未计入。",
    "HBM2; corpus FP16 and bandwidth figures are estimates, omitted": "HBM2。资料库的 FP16 和带宽均为估计值，未计入。",
    "64 GiB HBM per RDU as stated by the vendor (kept as 64 for consistency with other vendors' GB figures)": "厂商标称每个 RDU 配备 64 GiB HBM。为便于与其他厂商的 GB 数值对比，图中保留 64。",
    "LPDDR4X per Ultra card (4 AIC100 SoCs behind a PCIe switch, sold as one accelerator card); 870 TOPS INT8, FP16 peak not stated": "每张 Ultra 卡配置的 LPDDR4X（4 个 AIC100 SoC 连接到 PCIe 交换机，同一张加速卡出售）。INT8 为 870 TOPS，未披露 FP16 峰值。",
    "HBM3e, 6 stacks": "6 组 HBM3e 堆栈",
    "GDDR6-class, not HBM; manual says 16 GiB, HC36 slide says 16 GB": "采用 GDDR6 类内存，未用 HBM。手册列 16 GiB，HC36 幻灯片列 16 GB。",
    "HBM2e, 4 stacks": "4 组 HBM2e 堆栈",
    "HBM3, unified CPU+GPU pool (APU: 24 Zen 4 cores + 228 CUs); corpus gives no BF16 or bandwidth figure": "CPU 与 GPU 共享 HBM3（APU 含 24 个 Zen 4 核心和 228 个 CU）。资料库未列出 BF16 或带宽。",
    "HBM2e; Google's documentation lists 95 GB": "HBM2e。Google 文档列出 95 GB。",
    "HBM2e, 8 stacks": "8 组 HBM2e 堆栈",
    "GDDR6, 384-bit": "384 位 GDDR6",
    "HBM3; corpus bandwidth ~1.6 TB/s approximate, omitted; XLINK 200 GB/s is per port with port count undisclosed, omitted": "HBM3。约 1.6 TB/s 为估计带宽，未计入。XLINK 的 200 GB/s 是单端口值，未披露端口数，也未计入。",
    "GDDR6, single chip; p100a variant is 28 GB": "单芯片 GDDR6。p100a 变体为 28 GB。",
    "HBM3, 2 stacks on CoWoS-S": "CoWoS-S 上的 2 组 HBM3 堆栈",
    "HBM3e; AMD Oct-2024 launch spec is 256 GB, corpus carries 288 GB from the June-2024 preview - verify": "HBM3e。AMD 于 2024 年 10 月公布的上市规格为 256 GB，资料库采用 2024 年 6 月预览时的 288 GB，尚待核实。",
    "LPDDR5X capacity tier per Corsair card (2 chips x 4 chiplets, sold as one card); MXINT4/8/16 only so no FP16/BF16; bandwidth given only as ~400 GB/s and skipped": "每张 Corsair 卡的 LPDDR5X 容量档位（2 颗芯片，每颗 4 个小芯片，整卡出售）。仅支持 MXINT4/8/16，无 FP16/BF16。带宽仅有约 400 GB/s 的估计值，未计入。",
    "HBM2e, dual-die MCM (8 stacks); corpus FP16 ~800 TFLOPS and ~1.6 TB/s are approximations, omitted": "HBM2e，双裸片 MCM（8 组堆栈）。资料库的 FP16 约 800 TFLOPS 和带宽约 1.6 TB/s 均为估计值，未计入。",
    "4 dies x 32 GB per card; memory type, bandwidth and peak FLOPS not disclosed; first public appearance 2025-06 OEM certification, 128 GB disclosed 2026-04": "每张卡含 4 个 32 GB 裸片，未披露内存类型、带宽和峰值算力。2025 年 6 月通过 OEM 认证首次公开，2026 年 4 月披露 128 GB 容量。",
    "HBM3e; FP8 1000 TFLOPS is the only disclosed compute figure, FP16 ~500 is an estimate, omitted": "HBM3e。仅披露 FP8 算力 1000 TFLOPS，FP16 约 500 为估计值，未计入。",
    "memory type not disclosed (CoWoS suggests HBM); bandwidth and peak FLOPS not disclosed": "内存类型未公布（CoWoS 封装可能采用 HBM），带宽和峰值算力也未披露。",
    "HBM3e, 4 x 36 GB 12Hi, one 4-die package": "HBM3e，4 组 12 层 36 GB 堆栈，单个四裸片封装",
    "HiZQ 2.0 in-house HBM-class memory; Q4 2026 release": "自研 HBM 类内存 HiZQ 2.0，2026 年第四季度发布。",
    "HiBL 1.0 in-house HBM-class memory (chip spec); Atlas 350 shipping card derated to up to 112 GB / 1.4 TB/s": "自研 HBM 类内存 HiBL 1.0 的芯片规格。量产 Atlas 350 卡下调至最高 112 GB、1.4 TB/s。",
    "HBM3E, dual-die OAM module": "HBM3E，双裸片 OAM 模块",
    "LPDDR5 on the PCIe card, not HBM": "PCIe 卡配备 LPDDR5，未采用 HBM。",
    "8 on-package LPDDR5X-9600 devices per MCM (secondary tier); primary 3D-DRAM tier capacity not disclosed; peak TFLOPS not disclosed": "每个 MCM 封装含 8 个 LPDDR5X-9600 器件（第二层存储）。未披露主存储层 3D DRAM 容量与峰值算力。",
    "HBM3e; only FP4/FP8 peaks disclosed, no BF16": "HBM3e。仅公布 FP4 和 FP8 峰值，未披露 BF16。",
    "HBM2e; peak FLOPS not disclosed; 700 GB/s inter-chip (7 ICN links) direction unstated, omitted; PPU shown on CCTV 2025-09": "HBM2e，未披露峰值算力。7 条 ICN 链路的片间带宽 700 GB/s 未标明单向或双向，未计入。该 PPU 于 2025 年 9 月亮相央视。",
    "HBM3E, 6 stacks": "6 组 HBM3E 堆栈",
    "Alibaba wording is 144 GB 'on-chip memory'; type (reported HBM) not vendor-confirmed; bandwidth and FLOPS not disclosed; 800 GB/s inter-chip direction unstated, omitted": "阿里巴巴称其配备 144 GB「片上内存」。有报道称采用 HBM，厂商未确认。带宽和峰值算力未公开，片间 800 GB/s 未标明方向，未计入。",
    "HBM4, 12 stacks; HPC/sovereign SKU (up to 288 TFLOPS FP64), BF16 not disclosed; availability H1 2027": "12 组 HBM4 堆栈，面向高性能计算及主权算力的型号（FP64 最高 288 TFLOPS）。未披露 BF16，预计 2027 年上半年供货。",
    "4 NVLink 1 links, 160 GB/s aggregate bidirectional": "4 条 NVLink 1 链路，双向合计 160 GB/s",
    "6 NVLink 2 links, 300 GB/s aggregate bidirectional per GPU (Figure 2 date convention)": "6 条 NVLink 2 链路，每 GPU 双向合计 300 GB/s（沿用图 2 日期）",
    "NeuronLink v1 ring, aggregate bidirectional per chip": "NeuronLink v1 环形网络，按单芯片双向总带宽计",
    "Infinity Fabric links, ring topology; aggregate bidirectional per GPU": "Infinity Fabric 环形互连，按每 GPU 双向总带宽计",
    "3 Infinity Fabric links, aggregate bidirectional per GPU": "3 条 Infinity Fabric 链路，按每 GPU 双向总带宽计",
    "12 NVLink 3 links, 600 GB/s aggregate bidirectional per GPU": "12 条 NVLink 3 链路，每 GPU 双向合计 600 GB/s",
    "NeuronLink v2, 2D torus; aggregate bidirectional per chip": "NeuronLink v2 二维环面网络，按单芯片双向总带宽计",
    "GCU-LARE 2.0, stated bidirectional for T20-class parts": "GCU-LARE 2.0，T20 系列标称双向带宽",
    "8 Infinity Fabric links, aggregate bidirectional per package": "8 条 Infinity Fabric 链路，按每封装双向总带宽计",
    "ICI, 3D torus; aggregate bidirectional per chip": "ICI 三维环面网络，按单芯片双向总带宽计",
    "NeuronLink v2 ring; aggregate bidirectional per chip": "NeuronLink v2 环形网络，按单芯片双向总带宽计",
    "18 NVLink 4 links, 900 GB/s aggregate bidirectional per GPU": "18 条 NVLink 4 链路，每 GPU 双向合计 900 GB/s",
    "ICI, 2D torus; aggregate bidirectional per chip": "ICI 二维环面网络，按单芯片双向总带宽计",
    "NVLink 4 (18 links x 50 GB/s), vendor-stated bidirectional per GPU": "NVLink 4（18 条链路，每条 50 GB/s），采用厂商标称的每 GPU 双向总带宽。",
    "NeuronLink v3: 1024 GB/s intra-instance 2D torus + 256 GB/s inter-instance links; aggregate bidirectional per chip": "NeuronLink v3，实例内二维环面网络 1024 GB/s 加实例间链路 256 GB/s，按单芯片双向总带宽计。",
    "7 Infinity Fabric (XGMI) links x 128 GB/s, aggregate bidirectional per GPU": "7 条 Infinity Fabric (XGMI) 链路，每条 128 GB/s，按每 GPU 双向总带宽计。",
    "21 x 200 GbE RoCE v2 scale-up ports; corpus states 4.2 Tbps unidirectional -> doubled to 8.4 Tbps, /8 = 1050 GB/s": "21 个 200 GbE RoCE v2 纵向扩展端口。资料库列出单向 4.2 Tbps，双向为 8.4 Tbps，除以 8 得 1050 GB/s。",
    "7 XGMI links x 128 GB/s bidirectional, 8-GPU mesh (CDNA3 platform)": "7 条 XGMI 链路，每条双向 128 GB/s，连接 8 个 GPU 的网状网络（CDNA 3 平台）。",
    "18 NVLink 5 links, 1.8 TB/s aggregate bidirectional per GPU": "18 条 NVLink 5 链路，每 GPU 双向合计 1.8 TB/s",
    "NeuronLink v4 + NeuronSwitch-v1 all-to-all; aggregate bidirectional per chip": "NeuronLink v4 与 NeuronSwitch-v1 全互连，按单芯片双向总带宽计",
    "NVLink 5, 1.8 TB/s aggregate bidirectional per GPU": "NVLink 5，每 GPU 双向合计 1.8 TB/s",
    "Infinity Fabric links, aggregate bidirectional per GPU": "Infinity Fabric 互连，按每 GPU 双向总带宽计",
    "on-die NIC, 2.8 TB/s stated bidirectional; TB/s to GB/s x1000": "片上网卡标称双向带宽为 2.8 TB/s。换算成 GB/s 时乘以 1000。",
    "NVLink 6, 3.6 TB/s aggregate bidirectional per GPU, preliminary": "NVLink 6，每 GPU 双向合计 3.6 TB/s，初步规格。",
    "ICI, Boardfly topology; aggregate bidirectional per chip": "ICI，Boardfly 拓扑，按单芯片双向总带宽计。",
    "UALink over Ethernet (UALoE), 3.6 TB/s aggregate bidirectional per GPU": "以太网上的 UALink（UALoE），每 GPU 双向合计 3.6 TB/s。",
    "Tesla P100 SXM2. No Tensor Cores; the FP16 figure is CUDA-core throughput.": "Tesla P100 SXM2 没有 Tensor Core，FP16 指 CUDA 核心的吞吐量。",
    "All figures refer to the 80 GB SXM configuration introduced November 2020; the A100 40 GB was announced May 2020.": "数据均来自 2020 年 11 月推出的 80 GB SXM 版本。40 GB 的 A100 于 2020 年 5 月发布。",
    "H100 SXM5. Figure 2 uses the September 2022 availability month; Hopper was announced March 2022.": "H100 SXM5。图 2 采用 2022 年 9 月的供货日期。Hopper 于 2022 年 3 月发布。",
    "Figure 2 uses the December 2024 availability month; Blackwell was announced March 2024.": "图 2 采用 2024 年 12 月的供货日期。Blackwell 于 2024 年 3 月发布。",
    "Vera Rubin NVL72 per-GPU figures; NVIDIA marks them preliminary and subject to change.": "Vera Rubin NVL72 的单卡数据，NVIDIA 标为初步规格，后续可能调整。",
    "Both GCDs of the MI250X package.": "包含 MI250X 封装的两个 GCD。",
    "Figure 2 date convention (public availability); TPU v2 was announced May 2017.": "图 2 采用公开供货日期，TPU v2 于 2017 年 5 月发布。",
    "Figure 2 date convention (public availability); TPU v3 was announced May 2018.": "图 2 采用公开供货日期，TPU v3 于 2018 年 5 月发布。",
    "Figure 2 date convention; the survey's tables list TPU v4 under 2020 and Google announced v4 in 2021.": "沿用图 2 日期。综述表格将 TPU v4 列在 2020 年，Google 于 2021 年发布。",
    "Trillium. Figure 2 date convention (general availability); announced May 2024.": "Trillium。图 2 采用全面供货日期，发布于 2024 年 5 月。",
    "Ironwood. Figure 2 date convention; announced April 2025.": "Ironwood。沿用图 2 日期，发布于 2025 年 4 月。",
    "Sunfish (training). Google has not disclosed a BF16 peak.": "Sunfish（训练）。Google 未披露 BF16 峰值。",
    "Zebrafish (inference). Google has not disclosed a BF16 peak.": "Zebrafish（推理）。Google 未披露 BF16 峰值。",
    "Announced November 2018; Inf1 instances became available in 2019, the year used in the survey's tables.": "2018 年 11 月发布，Inf1 实例于 2019 年上线。综述表格采用上线年份。",
    "Announced December 2020; Trn1 instances became available in 2022, the year used in the survey's tables.": "2020 年 12 月发布，Trn1 实例于 2022 年上线。综述表格采用上线年份。",
    "Announced November 2022 (Inf2 preview); available 2023, the year used in the survey's tables.": "2022 年 11 月发布 Inf2 预览版，2023 年上线。综述表格采用上线年份。",
    "Announced November 2023; Trn2 instances became generally available December 2024, the year used in the survey's tables.": "2023 年 11 月发布，Trn2 实例于 2024 年 12 月全面上线。综述表格采用上线年份。",
    "Unveiled December 2024; Trn3 UltraServers listed under 2025 in the survey's tables.": "2024 年 12 月亮相，综述表格将 Trn3 UltraServers 列在 2025 年。",
    "Press-reported figures (Huawei publishes no public datasheet); the corpus dates the 910B to 2022-2023.": "数据来自媒体报道，华为未公开规格书。资料库记载 910B 的时间为 2022–2023 年。",
    "Press-reported figures; Kunlunxin publishes no public datasheet for the P800.": "数据来自媒体报道，昆仑芯未公开 P800 规格书。",
    "Press-reported capacity; Alibaba has not published a datasheet for the Zhenwu 810E.": "容量来自媒体报道，阿里巴巴未公布真武 810E 规格书。",
    "Press-reported figure; MetaX publishes no public peak-throughput datasheet.": "数据来自媒体报道，沐曦未发布公开的峰值吞吐量规格书。",
    "Press-reported figures; MetaX publishes no public datasheet for the C600.": "数据来自媒体报道，沐曦未公开 C600 规格书。",
    "Press-reported figure from the 2023 launch coverage.": "数据来自 2023 年产品发布时的媒体报道。"
  };
  function translateNote(record) {
    if (record.note && notes[record.note]) record.note = notes[record.note];
    if (record.unit === 'B params') record.unit = 'B 参数';
  }
  data.sources.forEach(translateNote);
  data.points.forEach(translateNote);
  Object.values(data.products).forEach(product => {
    translateNote(product);
    Object.values(product.metrics).forEach(translateNote);
  });
})();
