const { Group } = require("./models/Group");

// 1. 正确数据测试
const validGroup = new Group({
  groupname: "group_123",
  email: "test@email.com",
  mobile: 1234567890,
  profile: "this is a profile",
  avatarimage: "avatar.png"
});

const validError = validGroup.validateSync();

if (!validError) {
  console.log("✅ Valid group passed validation");
} else {
  console.log("❌ Valid group failed validation");
  console.log(validError.message);
}

// 2. 错误数据测试
const invalidGroup = new Group({
  groupname: "Group 123", // 有大写字母和空格，不符合规则
  email: "BADemail",      // 不是合法邮箱格式
  mobile: 1234567890,
  profile: "bad test",
  avatarimage: "avatar.png"
});

const invalidError = invalidGroup.validateSync();

if (invalidError) {
  console.log("✅ Invalid group failed validation as expected");

  for (let field in invalidError.errors) {
    console.log(`${field}: ${invalidError.errors[field].message}`);
  }
} else {
  console.log("❌ Invalid group unexpectedly passed validation");
}