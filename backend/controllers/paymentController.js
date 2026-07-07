const Razorpay = require("razorpay");
const crypto = require("crypto");

const isTestMode = process.env.TEST_MODE === "true";

const createOrder = async (req, res) => {
  try {
    // ---- TEST MODE: skip real Razorpay call ----
    if (isTestMode) {
      const fakeOrder = {
        id: "order_TEST_" + Date.now(),
        entity: "order",
        amount: req.body.amount * 100,
        amount_paid: 0,
        amount_due: req.body.amount * 100,
        currency: "INR",
        status: "created",
        test_mode: true,
      };
      console.log("[TEST_MODE] Fake Razorpay order created:", fakeOrder.id);
      return res.json(fakeOrder);
    }

    // ---- REAL MODE ----
    const instance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
    // Razorpay accepts amount in paise
    const options = {
      amount: req.body.amount * 100,
      currency: "INR",
    };
    const order = await instance.orders.create(options);
    if (!order) return res.status(500).send("Some error occured");
    res.json(order);
  } catch (error) {
    res.status(500).send(error);
  }
};

const verifyPayment = async (req, res) => {
  try {
    // ---- TEST MODE: always pass verification ----
    if (isTestMode) {
      console.log("[TEST_MODE] Skipping real signature verification, auto-approving payment");
      return res.status(200).json({
        message: "Payment verified successfully (TEST_MODE)",
        test_mode: true,
      });
    }

    // ---- REAL MODE ----
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;
    const sign = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(sign.toString())
      .digest("hex");
    if (razorpay_signature === expectedSign) {
      return res.status(200).json({ message: "Payment verified successfully" });
    } else {
      return res.status(400).json({ message: "Invalid signature sent!" });
    }
  } catch (error) {
    res.status(500).send(error);
  }
};

module.exports = { createOrder, verifyPayment };
