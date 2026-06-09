const sendResponse = require("../../../shared/sendResponse");
const catchAsync = require("../../../shared/catchAsync");
const PaypalService = require("./paypal.service");
const GooglePlayService = require("./googlePlay.service");

const successPage = catchAsync(async (req, res) => {
  res.render("success.ejs");
});

const cancelPage = catchAsync(async (req, res) => {
  res.render("cancel.ejs");
});

const postCheckoutForSubscription = catchAsync(async (req, res) => {
  const result = await PaypalService.postCheckoutForSubscription(
    req.user,
    req.body
  );
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Payment for subscription initialized",
    data: result,
  });
});

const verifyGooglePlaySubscription = catchAsync(async (req, res) => {
  const result = await GooglePlayService.verifySubscriptionPurchase(
    req.user,
    req.body
  );
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Google Play subscription verified successfully",
    data: result,
  });
});

const verifyGooglePlayProduct = catchAsync(async (req, res) => {
  const result = await GooglePlayService.verifyProductPurchase(
    req.user,
    req.body
  );
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Google Play product verified successfully",
    data: result,
  });
});

const handleGooglePlayWebhook = catchAsync(async (req, res) => {
  const result = await GooglePlayService.handleGooglePlayWebhook(req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Google Play webhook notification processed",
    data: result,
  });
});

const PaymentController = {
  successPage,
  cancelPage,
  postCheckoutForSubscription,
  verifyGooglePlaySubscription,
  verifyGooglePlayProduct,
  handleGooglePlayWebhook,
};

module.exports = { PaymentController };
