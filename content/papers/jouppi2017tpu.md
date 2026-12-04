---
published: true
order: 7
title: In-Datacenter Performance Analysis of a Tensor Processing Unit
cardTitle: 'Inside the first datacenter TPU'
dek: An empirical look at how a systolic matrix engine, memory, and latency constraints interact in production inference.
byline: Jouppi et al.
venue: ACM/IEEE ISCA
topics: [architecture, ml-systems]
keywords: [systolic array, accelerator, matrix multiplication, throughput, utilization, tail latency]
citation:
  key: jouppi2017tpu
  kind: inproceedings
  authors: [Norman P. Jouppi, Cliff Young, Nishant Patil, David Patterson, Gaurav Agrawal, Raminder Bajwa, Sarah Bates, Suresh Bhatia, Nan Boden, Al Borchers, Rick Boyle, Pierre-Luc Cantin, Clifford Chao, Chris Clark, Jeremy Coriell, Mike Daley, Matt Dau, Jeffrey Dean, Ben Gelb, Tara Vazir Ghaemmaghami, Rajendra Gottipati, William Gulland, Robert Hagmann, C. Richard Ho, Doug Hogberg, John Hu, Robert Hundt, Dan Hurt, Julian Ibarz, Aaron Jaffey, Alek Jaworski, Alexander Kaplan, Harshit Khaitan, Andy Koch, Naveen Kumar, Steve Lacy, James Laudon, James Law, Diemthu Le, Chris Leary, Zhuyuan Liu, Kyle Lucke, Alan Lundin, Gordon MacKean, Adriana Maggiore, Maire Mahony, Kieran Miller, Rahul Nagarajan, Ravi Narayanaswami, Ray Ni, Kathy Nix, Thomas Norrie, Mark Omernick, Narayana Penukonda, Andy Phelps, Jonathan Ross, Matt Ross, Amir Salek, Emad Samadiani, Chris Severn, Gregory Sizikov, Matthew Snelham, Jed Souter, Dan Steinberg, Andy Swing, Mercedes Tan, Gregory Thorson, Bo Tian, Horia Toma, Erick Tuttle, Vijay Vasudevan, Richard Walter, Walter Wang, Eric Wilcox, Doe Hyun Yoon]
  year: 2017
  publication: Proceedings of the 44th Annual International Symposium on Computer Architecture (ISCA)
  pages: 1--12
  doi: 10.1145/3079856.3080246
  url: https://arxiv.org/abs/1704.04760
---
## Key idea

A large systolic matrix unit can accelerate inference when data delivery and workload shape keep the array productive. The evaluation makes latency and memory part of the architectural question.

## Method and assumptions

The first-generation TPU combines a matrix engine with software-managed memory and a deterministic execution model. The paper evaluates production neural-network inference on that ASIC and contemporary Haswell and NVIDIA K80 hardware.

## Reported evidence

The paper lists **65,536 8-bit multiply–accumulate units** and **92 TOPS peak throughput**. Across its production workload mix the reported average performance advantage is about **15–30×** over the CPU/GPU baselines, with **30–80×** higher TOPS per watt. These figures use the paper's specific models, systems, and service latency requirements.

## Critical reading

Peak throughput describes the hardware's arithmetic capacity. Achieved throughput depends on data movement, operator shape, and the fit between workload and array. On an FPGA, control cycles, timing closure, and interconnect bandwidth can change the trade-off even when the arithmetic dataflow is similar.

## Connections and questions

For a systolic-array scaling study, hold the workload and available input bandwidth constant. Report cycles, achieved throughput, utilization, stall time, resource use, and clock rate at each array size.
