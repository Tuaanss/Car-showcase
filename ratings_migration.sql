-- Migration script để tạo bảng ratings cho chức năng đánh giá sao
-- Chạy script này trong MySQL để tạo bảng ratings

CREATE TABLE IF NOT EXISTS `ratings` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `userId` int(11) NOT NULL,
  `carId` int(11) NOT NULL,
  `rating` int(11) NOT NULL COMMENT 'Rating từ 1 đến 5 sao',
  `createdAt` datetime NOT NULL DEFAULT current_timestamp(),
  `updatedAt` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_user_car_rating` (`userId`, `carId`),
  KEY `idx_userId` (`userId`),
  KEY `idx_carId` (`carId`),
  CONSTRAINT `ratings_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `ratings_ibfk_2` FOREIGN KEY (`carId`) REFERENCES `cars` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Lưu ý: Validation rating từ 1-5 được xử lý ở application level (Sequelize model)
-- MySQL 8.0+ hỗ trợ CHECK constraint, nhưng để tương thích với các phiên bản cũ,
-- validation được thực hiện trong code thay vì database constraint

