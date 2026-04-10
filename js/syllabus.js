const SYLLABUS = {
    "paper1": [
        {
            "id": "c1",
            "tc": "細胞與生命分子",
            "en": "Cells and Molecules of Life",
            "topics": [
                {"tc": "生命的分子", "en": "Molecules of Life"},
                {"tc": "細胞結構", "en": "Cellular Organization"},
                {"tc": "物質穿越細胞膜的轉運", "en": "Movement of substances across membrane"},
                {"tc": "細胞代謝和酶", "en": "Cell Metabolism and Enzymes"}
            ]
        },
        {
            "id": "c2",
            "tc": "遺傳與進化",
            "en": "Genetics and Evolution",
            "topics": [
                {"tc": "細胞分裂", "en": "Cell Division"},
                {"tc": "基礎遺傳學", "en": "Basic Genetics"},
                {"tc": "分子遺傳學", "en": "Molecular Genetics"},
                {"tc": "生物進化", "en": "Biodiversity and Evolution"}
            ]
        },
        {
            "id": "c3",
            "tc": "生物與環境",
            "en": "Organisms and Environment",
            "topics": [
                {"tc": "植物的維持生命活動", "en": "Essential Life Processes in Plants"},
                {"tc": "動物的維持生命活動", "en": "Essential Life Processes in Animals"},
                {"tc": "協調與反應", "en": "Coordination and Response"},
                {"tc": "生態學", "en": "Ecosystems"}
            ]
        },
        {
            "id": "c4",
            "tc": "健康與疾病",
            "en": "Health and Diseases",
            "topics": [
                {"tc": "個人健康", "en": "Personal Health"},
                {"tc": "疾病", "en": "Diseases"},
                {"tc": "身體的防禦機制", "en": "Body Defense Mechanisms"}
            ]
        }
    ],
    "paper2": [
        {
            "id": "e1",
            "tc": "人體生理學：調節與控制",
            "en": "Human Physiology: Regulation and Control",
            "topics": [
                {"tc": "水份調節與排泄", "en": "Osmoregulation and Excretion"},
                {"tc": "體溫調節機制", "en": "Mechanism of Temperature Regulation"},
                {"tc": "血液氣體與血醣調節", "en": "Regulation of Blood Gases and Glucose Level"},
                {"tc": "生殖系統與排卵週期", "en": "Reproductive System and Menstrual Cycle"}
            ]
        },
        {
            "id": "e2",
            "tc": "應用生態學",
            "en": "Applied Ecology",
            "topics": [
                {"tc": "人類對環境的影響", "en": "Human Impact on the Environment"},
                {"tc": "環境污染與防治", "en": "Pollution Control and Mitigation"},
                {"tc": "生物多樣性與保育", "en": "Biodiversity and Conservation"},
                {"tc": "可持續發展與生態足跡", "en": "Sustainable Development and Ecological Footprint"}
            ]
        },
        {
            "id": "e3",
            "tc": "微生物與食物",
            "en": "Microorganisms and Food",
            "topics": [
                {"tc": "微生物的特性與生長", "en": "Characteristics and Growth of Microorganisms"},
                {"tc": "微生物在工業中的應用", "en": "Microorganisms in Industry"},
                {"tc": "食物加工與保存技術", "en": "Food Processing and Preservation Techniques"},
                {"tc": "食物安全與抗生素抗藥性", "en": "Food Safety and Antibiotic Resistance"}
            ]
        },
        {
            "id": "e4",
            "tc": "生物技術",
            "en": "Biotechnology",
            "topics": [
                {"tc": "重組 DNA 與 PCR 技術", "en": "Recombinant DNA and PCR Technology"},
                {"tc": "DNA 指紋分析與應用", "en": "DNA Profiling and Applications"},
                {"tc": "基因改造生物與倫理", "en": "GMOs and Bioethics"},
                {"tc": "醫學生物技術與基因治療", "en": "Medical Biotechnology and Gene Therapy"}
            ]
        }
    ]
};

if (typeof module !== 'undefined') {
    module.exports = SYLLABUS;
}
