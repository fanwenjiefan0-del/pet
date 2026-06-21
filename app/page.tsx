"use client";

import { FormEvent, useState } from "react";

const services = [
  {
    icon: "浴",
    title: "温和洗护",
    text: "使用低刺激洗护产品，包含梳毛、清洁、吹干和基础香氛护理。",
  },
  {
    icon: "剪",
    title: "造型修剪",
    text: "按品种和生活习惯设计造型，兼顾好看、清爽和后续打理便利。",
  },
  {
    icon: "护",
    title: "皮毛养护",
    text: "针对打结、浮毛、干燥和敏感皮肤，提供更细致的护理方案。",
  },
  {
    icon: "洁",
    title: "局部清洁",
    text: "耳道、脚底、指甲、肛门腺等细节护理，适合日常维护。",
  },
];

const environments = [
  {
    image: "/assets/store-interior-reception.png",
    title: "明亮接待区",
    text: "到店先做皮毛评估，服务项目与价格当面确认。",
    alt: "宠物洗护店明亮整洁的接待区",
  },
  {
    image: "/assets/store-interior-wash.png",
    title: "独立洗护区",
    text: "一宠一消毒，按犬猫状态调整水温、风力和安抚节奏。",
    alt: "宠物洗护店干净的独立洗护区",
  },
  {
    image: "/assets/store-interior-styling.png",
    title: "专业美容台",
    text: "修剪、梳理和局部护理分区完成，过程清晰可见。",
    alt: "宠物洗护店专业美容修剪台",
  },
];

const plans = [
  {
    title: "基础洗护",
    amount: "¥88",
    featured: false,
    items: ["基础洗澡吹干", "耳眼清洁", "脚底毛与指甲护理"],
    action: "预约基础洗护",
  },
  {
    title: "全套美容",
    amount: "¥168",
    featured: true,
    items: ["洗澡吹干与开结梳理", "全身造型修剪", "基础局部护理全包含"],
    action: "预约热门套餐",
  },
  {
    title: "猫咪护理",
    amount: "¥128",
    featured: false,
    items: ["低压安抚式洗护", "浮毛清理", "局部修剪与清洁"],
    action: "预约猫咪护理",
  },
];

const steps = [
  {
    number: "01",
    title: "到店评估",
    text: "确认性格、毛结、皮肤状态和主人期望。",
  },
  {
    number: "02",
    title: "分区洗护",
    text: "按犬猫差异调整水温、风力和清洁方式。",
  },
  {
    number: "03",
    title: "精细护理",
    text: "完成修剪、指甲、耳眼和脚底等细节。",
  },
  {
    number: "04",
    title: "交付建议",
    text: "告知皮毛观察结果和居家护理周期。",
  },
];

const reviews = [
  {
    text: "我家狗狗很怕吹风，护理师一直分段安抚，洗完毛很蓬松，状态也很放松。",
    name: "柚子主人",
    detail: "小型犬基础洗护",
    rating: 5,
  },
  {
    text: "价格提前说清楚，打结部位也会先确认能不能剪。猫咪回来没有应激。",
    name: "豆包主人",
    detail: "猫咪低压护理",
    rating: 5,
  },
  {
    text: "店里干净，没有很重的香味。脚底毛修得很细，走路不打滑了。",
    name: "奶茶主人",
    detail: "局部清洁",
    rating: 4,
  },
  {
    text: "第一次带它来美容，原本有点紧张，护理师会先让它闻闻工具，整个过程很有耐心。",
    name: "奥利奥主人",
    detail: "全套美容",
    rating: 5,
  },
  {
    text: "洗护前会检查耳朵和皮肤，结束后还提醒我最近换季要多梳毛，细节很贴心。",
    name: "团子主人",
    detail: "皮毛养护",
    rating: 5,
  },
  {
    text: "家里两只一起送来，时间安排得很稳，接回去身上清爽但不刺鼻。",
    name: "布丁主人",
    detail: "双宠洗护",
    rating: 5,
  },
  {
    text: "之前在别处剪得太短，这次会先沟通想保留的长度，修完自然很多。",
    name: "糯米主人",
    detail: "造型修剪",
    rating: 5,
  },
  {
    text: "预约后到店不用久等，洗完还拍了护理前后对比，能看出浮毛清理得很干净。",
    name: "可乐主人",
    detail: "换季浮毛护理",
    rating: 5,
  },
];

const storeInfo = {
  name: "萌爪洗护 Pet Grooming",
  address: "上海市静安区阳光路 128 号 1 层",
  area: "近阳光公园南门，门口可临停 15 分钟",
  score: 4.8,
  reviewCount: 126,
};

const ratingBreakdown = [
  { label: "洗护服务", score: 5 },
  { label: "店内环境", score: 5 },
  { label: "价格透明", score: 4 },
];

function renderStars(score: number) {
  return "★".repeat(score) + "☆".repeat(5 - score);
}

export default function Home() {
  const [bookingStatus, setBookingStatus] = useState("");

  function handleBookingSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();

    if (!name || !phone) {
      setBookingStatus("请先填写主人姓名和联系电话，我们才能确认预约。");
      return;
    }

    setBookingStatus("预约信息已收到，我们会在营业时间内联系你确认。");
    event.currentTarget.reset();
  }

  return (
    <>
      <header className="topbar">
        <nav className="nav" aria-label="主导航">
          <a className="brand" href="#top" aria-label="萌爪洗护首页">
            <span className="brand-mark">爪</span>
            <span>萌爪洗护 Pet Grooming</span>
          </a>
          <div className="links">
            <a href="#services">服务</a>
            <a href="#environment">环境</a>
            <a href="#pricing">套餐</a>
            <a href="#process">流程</a>
            <a href="#booking">预约</a>
          </div>
          <a className="btn" href="#booking">
            立即预约
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-label="宠物洗护店首页">
          <div className="hero-inner">
            <div>
              <span className="eyebrow">社区宠物洗护与护理</span>
              <h1>把每一次洗护，做成宠物安心的日常</h1>
              <p>
                萌爪洗护提供犬猫洗澡、修剪、护理和皮毛养护服务。全程一宠一消毒，温和产品，
                透明报价，让宠物干净舒服，也让主人放心。
              </p>
              <div className="hero-actions">
                <a className="btn" href="#booking">
                  预约到店
                </a>
                <a className="btn secondary" href="#pricing">
                  查看套餐
                </a>
              </div>
              <div className="quick-facts" aria-label="店铺亮点">
                <div className="fact">
                  <strong>1v1</strong>
                  <span>专属护理师接待</span>
                </div>
                <div className="fact">
                  <strong>45-90 分钟</strong>
                  <span>常规洗护时长</span>
                </div>
                <div className="fact">
                  <strong>每日消毒</strong>
                  <span>工具与台面分区清洁</span>
                </div>
              </div>
            </div>
            <div className="hero-media">
              <img
                src="/assets/pet-grooming-hero.png"
                alt="干净明亮的宠物洗护店内，一只洗护后的狗狗在美容台旁"
              />
              <div className="pet-type-badge" aria-label="宠物种类：小型犬">
                <span>宠物种类</span>
                <b>小型犬</b>
              </div>
              <div className="status-note">
                <b>今日可预约</b>
                <span>小型犬洗护、猫咪基础护理、局部修剪均有空位。</span>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="band">
          <div className="wrap">
            <div className="section-head">
              <h2>从基础清洁到精细造型，一站式照顾毛孩子</h2>
              <p>
                按宠物体型、毛发状态和性格安排服务，洗护前会先做皮毛检查，避免盲目冲洗和过度修剪。
              </p>
            </div>
            <div className="services">
              {services.map((service) => (
                <article className="service" key={service.title}>
                  <div className="icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="environment">
          <div className="wrap">
            <div className="section-head">
              <h2>看得见的环境，才更放心托付</h2>
              <p>
                接待、洗护和修剪区域分开管理，减少等待压力，也让每一步护理更稳定。
              </p>
            </div>
            <div className="environment-scroller" aria-label="店内环境图片">
              {environments.map((environment) => (
                <article className="environment-card" key={environment.title}>
                  <img src={environment.image} alt={environment.alt} />
                  <div className="environment-caption">
                    <b>{environment.title}</b>
                    <span>{environment.text}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="band">
          <div className="wrap">
            <div className="section-head">
              <h2>清晰套餐，按需选择</h2>
              <p>
                价格会根据体型、毛量和打结情况调整，到店评估后确认，不临时加价。
              </p>
            </div>
            <div className="pricing">
              {plans.map((plan) => (
                <article
                  className={plan.featured ? "price featured" : "price"}
                  key={plan.title}
                >
                  <h3>{plan.title}</h3>
                  <div className="amount">
                    {plan.amount} <small>起</small>
                  </div>
                  <ul>
                    {plan.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a className={plan.featured ? "btn" : "btn secondary"} href="#booking">
                    {plan.action}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="process">
          <div className="wrap">
            <div className="section-head">
              <h2>每一步都让主人看得明白</h2>
              <p>
                服务过程可拍照反馈，护理师会记录皮毛状态和下次护理建议。
              </p>
            </div>
            <div className="process">
              {steps.map((step) => (
                <article className="step" key={step.number}>
                  <div className="icon">{step.number}</div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <div className="section-head">
              <h2>附近宠物主人的真实反馈</h2>
              <p>小店重视回头客，也认真对待第一次到店的紧张小朋友。</p>
            </div>
            <div className="review-system">
              <div className="review-score">
                <span>综合评分</span>
                <strong>{storeInfo.score}</strong>
                <div className="stars" aria-label={`综合评分 ${storeInfo.score} 星`}>
                  ★★★★★
                </div>
                <small>{storeInfo.reviewCount} 条真实到店评价</small>
              </div>
              <div className="rating-breakdown">
                {ratingBreakdown.map((item) => (
                  <div className="rating-metric" key={item.label}>
                    <span>{item.label}</span>
                    <span className="stars" aria-hidden="true">
                      {renderStars(item.score)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="reviews" aria-label="客户评价轮播">
              <div className="review-track">
                {[...reviews, ...reviews].map((review, index) => (
                  <article
                    className="quote"
                    key={`${review.name}-${index}`}
                    aria-hidden={index >= reviews.length}
                  >
                    <div className="rating-row" aria-label={`${review.rating} 星评价`}>
                      <span className="stars" aria-hidden="true">
                        {renderStars(review.rating)}
                      </span>
                      <span>{review.rating}.0</span>
                    </div>
                    <p>{review.text}</p>
                    <div className="review-meta">
                      <b>{review.name}</b>
                      <span>{review.detail}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="booking">
          <div className="wrap booking">
            <div>
              <div className="section-head compact">
                <h2>预约一次干净、安心的洗护</h2>
              </div>
              <p>
                填写信息后，我们会在营业时间内联系确认服务项目、到店时间和注意事项。
              </p>
              <div className="store-card">
                <span className="store-card-label">店铺地址</span>
                <div className="store-map" aria-label={`${storeInfo.name} 位置示意地图`}>
                  <img
                    className="store-map-image"
                    src="/assets/store-map-app-view.png"
                    alt=""
                    aria-hidden="true"
                  />
                  <span className="map-name-mask" aria-hidden="true" />
                  <span className="map-shop-name">萌爪宠物店</span>
                  <div className="shop-pin">
                    <div className="pet-marker" aria-hidden="true">
                      <span className="pet-ear left" />
                      <span className="pet-ear right" />
                      <span className="pet-face">
                        <span className="pet-eye left" />
                        <span className="pet-eye right" />
                        <span className="pet-nose" />
                      </span>
                    </div>
                    <b>萌爪宠物店</b>
                  </div>
                </div>
                <div className="store-address">
                  <h3>{storeInfo.name}</h3>
                  <p>{storeInfo.address}</p>
                  <span>{storeInfo.area}</span>
                </div>
                <div className="store-rating" aria-label={`店铺综合评分 ${storeInfo.score} 星`}>
                  <span className="stars" aria-hidden="true">
                    ★★★★★
                  </span>
                  <b>{storeInfo.score}</b>
                  <span>{storeInfo.reviewCount} 条评价</span>
                </div>
              </div>
              <div className="contact-list">
                <div className="contact-item">
                  <b>电话</b>
                  <span>021-8888 6620</span>
                </div>
                <div className="contact-item">
                  <b>地址</b>
                  <span>{storeInfo.address}</span>
                </div>
                <div className="contact-item">
                  <b>营业</b>
                  <span>周一至周日 10:00-20:00</span>
                </div>
              </div>
            </div>
            <form onSubmit={handleBookingSubmit}>
              <div className="form-row">
                <label>
                  主人姓名
                  <input type="text" name="name" placeholder="例如：王女士" />
                </label>
                <label>
                  联系电话
                  <input type="tel" name="phone" placeholder="请输入手机号" />
                </label>
              </div>
              <div className="form-row">
                <label>
                  宠物类型
                  <select name="pet" defaultValue="小型犬">
                    <option>小型犬</option>
                    <option>中大型犬</option>
                    <option>猫咪</option>
                    <option>其他</option>
                  </select>
                </label>
                <label>
                  服务项目
                  <select name="service" defaultValue="基础洗护">
                    <option>基础洗护</option>
                    <option>全套美容</option>
                    <option>猫咪护理</option>
                    <option>局部清洁</option>
                  </select>
                </label>
              </div>
              <label>
                期望时间
                <input type="text" name="time" placeholder="例如：本周六下午 3 点" />
              </label>
              <label>
                备注
                <textarea
                  name="note"
                  placeholder="宠物年龄、体重、是否怕水或容易紧张"
                />
              </label>
              <button className="btn" type="submit">
                提交预约信息
              </button>
              {bookingStatus ? (
                <p className="form-status" role="status" aria-live="polite">
                  {bookingStatus}
                </p>
              ) : null}
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <b>萌爪洗护 Pet Grooming</b>
          <span>专业洗护，温柔对待每一只毛孩子。</span>
        </div>
      </footer>
    </>
  );
}
