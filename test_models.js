// Comprehensive verification test script for Models and Business Logic
import { UserModel } from './src/models/UserModel.js';
import { SwipeModel } from './src/models/SwipeModel.js';
import { MatchModel } from './src/models/MatchModel.js';
import { ChatModel } from './src/models/ChatModel.js';

console.log('--- STARTING BUSINESS LOGIC TESTS ---');

let passedTests = 0;
let totalTests = 0;

function assert(condition, message) {
  totalTests++;
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    process.exit(1);
  } else {
    console.log(`✅ PASSED: ${message}`);
    passedTests++;
  }
}

// 1. UserModel Tests
console.log('\n[1. Testing UserModel]');
assert(UserModel.calculateAge('2004-05-14') >= 20, 'Calculate age returns correct age >= 20');
assert(UserModel.calculateAge('2015-01-01') < 18, 'Calculate age returns < 18 for young date');

// Validation: under 18
const under18 = UserModel.validateProfile({
  displayName: 'Em Bé',
  birthDate: '2015-05-15',
  major: 'Công nghệ Thông tin',
  cohort: 'D24',
  campus: 'Hà Nội',
  connectionGoal: 'Tìm bạn học',
});
assert(!under18.isValid && under18.errors.birthDate, 'Reject user under 18');

// Validation: whitespace-only display name
const whitespaceName = UserModel.validateProfile({
  displayName: '    ',
  birthDate: '2002-05-15',
  major: 'Công nghệ Thông tin',
  cohort: 'D24',
  campus: 'Hà Nội',
  connectionGoal: 'Tìm bạn học',
});
assert(!whitespaceName.isValid && whitespaceName.errors.displayName, 'Reject whitespace-only name');

// Validation: valid profile
const validProfile = UserModel.validateProfile({
  displayName: 'Nguyễn Văn A',
  birthDate: '2003-05-15',
  major: 'Công nghệ Thông tin',
  cohort: 'D21',
  campus: 'Hà Nội',
  connectionGoal: 'Hẹn hò lãng mạn',
  bio: 'Chào mọi người',
});
assert(validProfile.isValid, 'Accept valid profile');

// Filter Discover Users
const mockUsers = [
  { id: 'u1', birthDate: '2004-01-01', currentAddress: {province:'Hà Nội'}, connectionGoal: 'Hẹn hò', interests: ['Code'] },
  { id: 'u2', birthDate: '2003-01-01', currentAddress: {province:'Hà Nội'}, connectionGoal: 'Hẹn hò', interests: ['Anime'] },
  { id: 'u3', birthDate: '2002-01-01', currentAddress: {province:'Hồ Chí Minh'}, connectionGoal: 'Học tập', interests: ['Code', 'Sách'] },
  { id: 'u4', birthDate: '2001-01-01', currentAddress: {province:'Hà Nội'}, connectionGoal: 'Hẹn hò', interests: ['Game'] },
];

const filtered = UserModel.filterDiscoverUsers({
  users: mockUsers,
  currentUserId: 'u1', // Exclude self
  swipedTargetIds: new Set(['u4']), // Exclude already swiped
  blockedUserIds: new Set(),
  activeMatchedUserIds: new Set(),
  filters: {
    addressProvince: 'Hà Nội',
    connectionGoal: 'all',
  },
});
assert(filtered.length === 1 && filtered[0].id === 'u2', 'filterDiscoverUsers excludes self & swiped, filters by province');

// 2. SwipeModel Tests
console.log('\n[2. Testing SwipeModel]');
const swipes = [
  { fromUserId: 'u1', toUserId: 'u2', action: 'like' },
  { fromUserId: 'u2', toUserId: 'u1', action: 'like' },
  { fromUserId: 'u1', toUserId: 'u3', action: 'pass' },
];

assert(SwipeModel.hasTargetLikedUser(swipes, 'u2', 'u1') === true, 'Mutual like detected between u1 and u2');
assert(SwipeModel.hasTargetLikedUser(swipes, 'u3', 'u1') === false, 'Non-existent like returns false');
const swipedIds = SwipeModel.getSwipedTargetIds(swipes, 'u1');
assert(swipedIds.has('u2') && swipedIds.has('u3') && swipedIds.size === 2, 'getSwipedTargetIds gets all targets of current user');

// 3. MatchModel Tests
console.log('\n[3. Testing MatchModel]');
const pair1 = MatchModel.generatePairKey('user-A', 'user-B');
const pair2 = MatchModel.generatePairKey('user-B', 'user-A');
assert(pair1 === pair2, 'generatePairKey is commutative / sorted');

const newMatch = MatchModel.createMatchRecord('user-A', 'user-B');
assert(newMatch.status === 'active' && newMatch.userIds.length === 2, 'createMatchRecord sets active status');

const deactivated = MatchModel.deactivateMatch(newMatch);
assert(deactivated.status === 'inactive', 'deactivateMatch updates status to inactive');

// 4. ChatModel Tests
console.log('\n[4. Testing ChatModel]');
const conv = {
  id: 'c1',
  matchId: 'm1',
  participantIds: ['u1', 'u2'],
  lastReadAtByUser: {
    u1: '2026-09-24T10:00:00.000Z',
    u2: '2026-09-24T12:00:00.000Z',
  },
};

const messages = [
  { id: 'm1', conversationId: 'c1', senderId: 'u2', content: 'Tin nhắn cũ', createdAt: '2026-09-24T09:00:00.000Z' },
  { id: 'm2', conversationId: 'c1', senderId: 'u2', content: 'Tin nhắn mới', createdAt: '2026-09-24T11:00:00.000Z' },
  { id: 'm3', conversationId: 'c1', senderId: 'u1', content: 'Tin tôi gửi', createdAt: '2026-09-24T11:30:00.000Z' },
];

const unreadCountU1 = ChatModel.calculateUnreadCount(messages, conv, 'u1');
assert(unreadCountU1 === 1, `Unread count for u1 should be 1 (actual: ${unreadCountU1})`);

assert(ChatModel.calculateUnreadCount([], conv, 'u2') === 0, 'No unread messages in an empty conversation');
// 5. Vietnam 3-Level Address & Regional Matching Algorithm Tests
console.log('\n[5. Testing Vietnam 3-Level Address & Regional Matching]');
import { calculateRegionalProximity, checkSameHometown } from './src/data/vietnamAddressData.js';

const userAddr1 = { province: 'Hà Nội', district: 'Quận Hà Đông', ward: 'Phường Mộ Lao' };
const userAddr2SameWard = { province: 'Hà Nội', district: 'Quận Hà Đông', ward: 'Phường Mộ Lao' };
const userAddr3SameDist = { province: 'Hà Nội', district: 'Quận Hà Đông', ward: 'Phường Văn Quán' };
const userAddr4SameCity = { province: 'Hà Nội', district: 'Quận Cầu Giấy', ward: 'Phường Dịch Vọng Hậu' };
const userAddr5DiffCity = { province: 'TP. Hồ Chí Minh', district: 'TP. Thủ Đức', ward: 'Phường Hiệp Phú' };

const matchWard = calculateRegionalProximity(userAddr1, userAddr2SameWard);
assert(matchWard.matchLevel === 'same_ward' && matchWard.score === 100, 'Same ward match returns 100 score');

const matchDist = calculateRegionalProximity(userAddr1, userAddr3SameDist);
assert(matchDist.matchLevel === 'same_district' && matchDist.score === 75, 'Same district match returns 75 score');

const matchCity = calculateRegionalProximity(userAddr1, userAddr4SameCity);
assert(matchCity.matchLevel === 'same_province' && matchCity.score === 45, 'Same city match returns 45 score');

const matchDiff = calculateRegionalProximity(userAddr1, userAddr5DiffCity);
assert(matchDiff.matchLevel === 'different_province' && matchDiff.score === 0, 'Different city match returns 0 score');

assert(checkSameHometown('Nam Định', 'Nam Định') === true, 'Exact hometown match');
assert(checkSameHometown('Hải Phòng', 'Nam Định') === false, 'Different hometown returns false');

// Testing regional filter in UserModel
const regionalTestUsers = [
  { id: 'me', displayName: 'Tôi', birthDate: '2003-01-01', campus: 'Hà Nội', hometown: 'Nam Định', currentAddress: userAddr1 },
  { id: 'near1', displayName: 'Bạn Cùng Phường', birthDate: '2003-01-01', campus: 'Hà Nội', hometown: 'Hải Phòng', currentAddress: userAddr2SameWard },
  { id: 'near2', displayName: 'Bạn Cùng Quận', birthDate: '2003-01-01', campus: 'Hà Nội', hometown: 'Nam Định', currentAddress: userAddr3SameDist },
  { id: 'far1', displayName: 'Bạn Cùng Thành Phố', birthDate: '2003-01-01', campus: 'Hà Nội', hometown: 'Thái Bình', currentAddress: userAddr4SameCity },
];

const sameWardFiltered = UserModel.filterDiscoverUsers({
  users: regionalTestUsers,
  currentUserId: 'me',
  currentUser: regionalTestUsers[0],
  filters: { regionalScope: 'same_ward' },
});
assert(sameWardFiltered.length === 1 && sameWardFiltered[0].id === 'near1', 'regionalScope=same_ward filters only same ward users');

const sameHometownFiltered = UserModel.filterDiscoverUsers({
  users: regionalTestUsers,
  currentUserId: 'me',
  currentUser: regionalTestUsers[0],
  filters: { regionalScope: 'same_hometown' },
});
assert(sameHometownFiltered.length === 1 && sameHometownFiltered[0].id === 'near2', 'regionalScope=same_hometown filters only same hometown users');

// Random pairing has no discovery preferences or distance restrictions.
const participant = { birthDate: '2000-01-01', randomEnabled: true, gender: 'Nam' };
const me = { ...participant, id: 'self', freeTimes: ['Tối', 'Sáng'], dateIdeas: ['Đi dạo'] };
const pool = {
  me,
  users: [
    me, { ...participant, id: 'a', gender: 'Nữ', campus: 'TP.HCM' },
    { ...participant, id: 'b' }, { ...participant, id: 'blocked' },
    { ...participant, id: 'blockedMe' }, { ...participant, id: 'former' },
    { ...participant, id: 'current' }, { ...participant, id: 'off', randomEnabled: false },
    { ...participant, id: 'underage', birthDate: new Date().toISOString() },
  ],
  settings: [{ userId: 'self', blockedUserIds: ['blocked'] }, { userId: 'blockedMe', blockedUserIds: ['self'] }],
  matches: [{ userIds: ['former', 'self'], status: 'inactive' }, { userIds: ['self', 'current'], status: 'active' }],
};
const candidates = gender => MatchModel.randomCandidates({ ...pool, gender }).map(user => user.id).join(',');
assert(candidates('all') === 'a,b', 'Random excludes self, blocks both ways, past and current pairs, opt-outs and minors');
assert(candidates('Nam') === 'b', 'Random accepts only selected gender');
assert(candidates('Nữ') === 'a', 'Random includes other campuses');
assert(candidates('Khác') === '', 'Empty pool does not fall back to another gender');
const ranked = UserModel.filterDiscoverUsers({
  currentUserId: me.id, currentUser: me,
  users: [{ ...participant, id: 'less' }, { ...me, id: 'more' }],
});
assert(ranked[0].id === 'more', 'Shared preferences improve discovery rank');
assert(ranked[0].shared.length === 2, 'Each matching category counts once');

const privateUser = {
  ...regionalTestUsers[2], email: 'private', studentId: 'private', addressStreet: 'private',
  interests: ['A'], bio: 'private', occupation: 'IT', location: { distance: 2, area: 'private' },
  visibility: { interests: 'hidden', intro: 'matched', hometown: 'matched', residence: 'matched' },
};
const viewer = { ...regionalTestUsers[0], interests: ['A'] };
const [publicCard] = UserModel.filterDiscoverUsers({
  currentUserId: viewer.id, currentUser: viewer, users: [privateUser], filters: { regionalScope: 'same_hometown' },
});
assert(publicCard.occupation === 'IT' && !publicCard.bio && !publicCard.hometown && !publicCard.isSameHometown, 'Filter before applying visibility');
assert(!publicCard.currentAddress && !publicCard.location && !publicCard.regionalMatch, 'Hide location and proximity by default');
const pairedCard = UserModel.forViewer(privateUser, viewer, true);
assert(pairedCard.bio && pairedCard.hometown && pairedCard.currentAddress.province, 'Match can see opted-in fields');
assert(!pairedCard.interests && !pairedCard.shared.length, 'Shared traits respect hidden interests');
assert(!pairedCard.currentAddress.ward && !pairedCard.addressStreet && !pairedCard.email && !pairedCard.studentId && !pairedCard.birthDate, 'Keep private fields out of matched profiles');
assert(!UserModel.forViewer(privateUser, viewer).bio, 'Unmatching hides match-only data');

console.log(`\n🎉 ALL ${passedTests}/${totalTests} TESTS PASSED SUCCESSFULLY!`);

