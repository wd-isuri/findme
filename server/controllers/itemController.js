
import Item from "../models/Item.js";

// Create Item
export const createItem = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      type,
      dateLost,
      location,
      secretDetail,
    } = req.body;

    const itemData = {
      title,
      description,
      category,
      type,
      dateLost: dateLost || null,
      location,
      secretDetail: secretDetail || "",
      reportedBy: req.user._id,
    };

    if (req.file) {
      itemData.imageUrl = `/uploads/${req.file.filename}`;
    }

    const newItem = await Item.create(itemData);

    const publicItem = newItem.toObject();
    delete publicItem.secretDetail;

    res.status(201).json({
      success: true,
      message: "Item reported successfully!",
      data: publicItem,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Unable to report item. Please check your details.",
    });
  }
};

// Get All Items
export const getItems = async (req, res) => {
  try {
    const { category, type, search } = req.query;
    const query = {};

    if (category) {
      query.category = category;
    }

    if (type) {
      query.type = type.toUpperCase();
    }

    if (search) {
      const escapedSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      query.$or = [
        { title: { $regex: escapedSearch, $options: "i" } },
        { description: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    const items = await Item.find(query)
      .select("-secretDetail")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error while fetching items",
    });
  }
};

// Get Item by ID
export const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id)
      .select("-secretDetail");

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid item ID",
    });
  }
};