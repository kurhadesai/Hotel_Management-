const express = require("express");
const { buildCrudRouter } = require("../utils/routeFactory");
const {
  Slider,
  HomeAbout,
  Service,
  Room,
  Testimonial,
  BlogEvent,
  AboutUs,
  AboutService,
  Restaurant,
  Video,
  Gallery,
  Info,
  MapLink,
} = require("../models");

const router = express.Router();

router.use("/sliders", buildCrudRouter(Slider, {
  imageFields: ["image"],
  requiredFields: ["heading"],
}));

router.use("/home-about", buildCrudRouter(HomeAbout, {
  imageFields: ["image1", "image2"],
  requiredFields: ["heading"],
}));

router.use("/services", buildCrudRouter(Service, {
  imageFields: ["image"],
  requiredFields: ["heading"],
}));

router.use("/rooms", buildCrudRouter(Room, {
  imageFields: ["image"],
  requiredFields: ["heading", "price"],
}));

router.use("/testimonials", buildCrudRouter(Testimonial, {
  requiredFields: ["heading"],
}));

router.use("/blog-events", buildCrudRouter(BlogEvent, {
  imageFields: ["image"],
  requiredFields: ["title"],
}));

router.use("/about-us", buildCrudRouter(AboutUs, {
  requiredFields: ["heading"],
}));

router.use("/about-services", buildCrudRouter(AboutService, {
  requiredFields: ["heading"],
}));

router.use("/restaurants", buildCrudRouter(Restaurant, {
  imageFields: ["image"],
  requiredFields: ["heading"],
}));

router.use("/videos", buildCrudRouter(Video, {
  imageFields: ["image"],
  requiredFields: ["title"],
}));

router.use("/gallery", buildCrudRouter(Gallery, {
  imageFields: ["image"],
  requiredFields: ["heading"],
}));

router.use("/info", buildCrudRouter(Info, {
  requiredFields: ["address", "mobile", "email"],
}));

router.use("/map", buildCrudRouter(MapLink, {
  requiredFields: ["link"],
}));

// @desc  Aggregated data needed to render the public Home page in a single request
// @route GET /api/content/home-summary
router.get("/home-summary", async (req, res, next) => {
  try {
    const [slider, about, services, rooms, testimonials, blogEvents, info] = await Promise.all([
      Slider.findAll({ order: [["id", "DESC"]] }),
      HomeAbout.findAll({ order: [["id", "DESC"]] }),
      Service.findAll({ order: [["id", "DESC"]] }),
      Room.findAll({ order: [["id", "DESC"]] }),
      Testimonial.findAll({ order: [["id", "DESC"]] }),
      BlogEvent.findAll({ order: [["id", "DESC"]] }),
      Info.findAll({ order: [["id", "DESC"]] }),
    ]);
    res.json({ success: true, data: { slider, about, services, rooms, testimonials, blogEvents, info } });
  } catch (err) {
    next(err);
  }
});

// @desc  Aggregated data needed to render the public About page in a single request
// @route GET /api/content/about-summary
router.get("/about-summary", async (req, res, next) => {
  try {
    const [aboutUs, services, restaurants, video, gallery, info] = await Promise.all([
      AboutUs.findAll({ order: [["id", "DESC"]] }),
      AboutService.findAll({ order: [["id", "DESC"]] }),
      Restaurant.findAll({ order: [["id", "DESC"]] }),
      Video.findAll({ order: [["id", "DESC"]] }),
      Gallery.findAll({ order: [["id", "DESC"]] }),
      Info.findAll({ order: [["id", "DESC"]] }),
    ]);
    res.json({ success: true, data: { aboutUs, services, restaurants, video, gallery, info } });
  } catch (err) {
    next(err);
  }
});

// @desc  Aggregated data needed to render the public Contact page in a single request
// @route GET /api/content/contact-summary
router.get("/contact-summary", async (req, res, next) => {
  try {
    const [info, map] = await Promise.all([
      Info.findAll({ order: [["id", "DESC"]] }),
      MapLink.findAll({ order: [["id", "DESC"]] }),
    ]);
    res.json({ success: true, data: { info, map } });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
