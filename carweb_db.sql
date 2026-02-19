-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 21, 2025 at 03:35 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `carweb_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `bookings`
--

CREATE TABLE `bookings` (
  `id` int(11) NOT NULL,
  `userId` int(11) DEFAULT NULL,
  `carId` int(11) NOT NULL,
  `type` enum('consult','test-drive') NOT NULL,
  `date` date NOT NULL,
  `timeSlot` varchar(10) NOT NULL COMMENT 'Format: HH:mm',
  `status` enum('pending','confirmed','cancelled') DEFAULT 'pending',
  `createdAt` datetime NOT NULL DEFAULT current_timestamp(),
  `updatedAt` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `bookings`
--

INSERT INTO `bookings` (`id`, `userId`, `carId`, `type`, `date`, `timeSlot`, `status`, `createdAt`, `updatedAt`) VALUES
(2, 1, 14, 'consult', '2025-12-26', '10:15', 'confirmed', '2025-12-20 14:08:08', '2025-12-20 14:51:30'),
(3, 1, 13, 'consult', '2025-12-22', '10:15', 'confirmed', '2025-12-21 14:31:10', '2025-12-21 14:32:22');

-- --------------------------------------------------------

--
-- Table structure for table `cars`
--

CREATE TABLE `cars` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `brand` varchar(255) DEFAULT NULL,
  `category` varchar(255) DEFAULT NULL,
  `price` varchar(255) DEFAULT NULL,
  `images` text DEFAULT NULL,
  `modelPath` varchar(255) DEFAULT NULL,
  `sketchfabUrl` text DEFAULT NULL,
  `videoUrl` text DEFAULT NULL,
  `specifications` text DEFAULT NULL,
  `description` text DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `cars`
--

INSERT INTO `cars` (`id`, `name`, `brand`, `category`, `price`, `images`, `modelPath`, `sketchfabUrl`, `videoUrl`, `specifications`, `description`, `createdAt`, `updatedAt`) VALUES
(13, 'Nissan Skyline GT-R R35', 'Nissan', 'Thể thao', '6.500.000.000 VNĐ', '[\"https://i.pinimg.com/1200x/de/0f/e1/de0fe18b76d96e4e56e9009c063ed787.jpg\", \"https://i.pinimg.com/1200x/53/56/32/535632f08493d12666caaa57f16c76fe.jpg\", \"https://i.pinimg.com/1200x/79/39/84/7939841795c9353f54a51ec4405ebe60.jpg\"]', NULL, 'https://sketchfab.com/models/7b142ea3376e4811a326256c59bbc7a2/embed', 'https://www.youtube.com/embed/hJqJPW7FdQk', '{\"Nhiên liệu\":\"Xăng\",\"Kiểu động cơ\":\"V6 3.8L Twin-Turbo (VR38DETT)\",\"Dung tích (cc)\":\"3799\",\"Công suất\":\"565 hp (tuỳ phiên bản/thị trường)\",\"Mô-men xoắn\":\"633 Nm (tuỳ phiên bản/thị trường)\",\"Hộp số\":\"6AT ly hợp kép\",\"Dẫn động\":\"AWD\",\"0–100 km/h\":\"N/A\",\"Tốc độ tối đa\":\"N/A\",\"Số chỗ\":\"4\",\"Ghi chú\":\"Thông số GT-R thay đổi theo năm/phiên bản & thị trường\"}', 'GT‑R R35 là biểu tượng hiệu năng của Nissan (biệt danh “Godzilla”), nổi tiếng với khả năng tăng tốc mạnh mẽ và hệ dẫn động AWD bám đường.', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(14, '2024 Nissan Pathfinder', 'Nissan', 'SUV', '1.600.000.000 VNĐ', '[\"https://i.pinimg.com/736x/fc/9b/39/fc9b39865e3922fec4b5ad5d5ede1f09.jpg\", \"https://static.foxdealer.com/484/2024/03/2024_Nissan_Pathfinder_white_exterior-1.png\", \"https://content.homenetiol.com/2000292/2143540/0x0/49381acedd6b4e7db9cbe4140912b142.jpg\"]', NULL, 'https://sketchfab.com/models/92a0f988e83a45248f3dadd97c0c1b36/embed', 'https://www.youtube.com/embed/9PH4qw-tL_E', '{\"Nhiên liệu\":\"Xăng\",\"Kiểu động cơ\":\"V6 3.5L\",\"Dung tích (cc)\":\"3498\",\"Công suất\":\"284 hp\",\"Mô-men xoắn\":\"351 Nm\",\"Hộp số\":\"9AT\",\"Dẫn động\":\"FWD/AWD (tuỳ phiên bản)\",\"0–100 km/h\":\"N/A\",\"Tốc độ tối đa\":\"N/A\",\"Số chỗ\":\"7–8\",\"Ghi chú\":\"Thông số chuẩn theo cấu hình bán tại từng thị trường\"}', 'Pathfinder 2024 là SUV 3 hàng ghế hướng gia đình, tập trung tiện nghi, rộng rãi và có tuỳ chọn AWD cho đường xấu.', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(15, '2020 Nissan Sentra Sylphy', 'Nissan', 'Sedan', '650.000.000 VNĐ', '[\"https://img1.oto.com.vn/crop/762x429/2019/04/16/4FXoELMG/nissan-sentra-2020-7-131e_wm.jpg\", \"https://autopro8.mediacdn.vn/2019/11/14/48a34547-2020-nissan-sylphy-3-15737174775421486532122.jpg\", \"https://autopro8.mediacdn.vn/zoom/600_315/2019/11/14/c7d778cb-2020-nissan-sylphy-5-15737174776091029033920-crop-15737175968891218687720.jpg\"]', NULL, 'https://sketchfab.com/models/74de3cda4e0c4d3eb493ea1ebc7c72e4/embed', 'https://www.youtube.com/embed/dpE5hGWKHus', '{\"Nhiên liệu\":\"Xăng\",\"Kiểu động cơ\":\"I4 2.0L (Sentra - nhiều thị trường)\",\"Dung tích (cc)\":\"1997\",\"Công suất\":\"149 hp (Sentra)\",\"Mô-men xoắn\":\"N/A\",\"Hộp số\":\"CVT (tuỳ phiên bản)\",\"Dẫn động\":\"FWD\",\"0–100 km/h\":\"N/A\",\"Tốc độ tối đa\":\"N/A\",\"Số chỗ\":\"5\",\"Ghi chú\":\"Sylphy/Sentra tuỳ thị trường có thể khác động cơ/hộp số\"}', 'Sentra/Sylphy 2020 là sedan hạng C thiên về tính thực dụng và tiết kiệm, thiết kế hiện đại, phù hợp đi phố và gia đình.', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(16, 'Porsche 911 Carrera 4S', 'Porsche', 'Thể thao', '14.000.000.000 VNĐ', '[\"https://xedoisong.vn/uploads/user_4/2025/t7/3/porsche/nghenhin_xedoisong_porsche-911-carrera-4s-4.jpg\", \"https://res.cloudinary.com/dljmf7bk8/image/upload/f_auto,fl_lossy,c_limit,w_1920,dpr_auto,q_75/v1716989265/S24_0908_fine_36fec7579e.webp\", \"https://i.wpimg.pl/460x350/superauto.wpcdn.pl/articles/83bd110f3f824006b1227657c628f83a.jpg\"]', 'https://sketchfab.com/models/d01b254483794de3819786d93e0e1ebf/embed', NULL, 'https://www.youtube.com/embed/P6L1iFjqr2s', '{\"Nhiên liệu\":\"Xăng\",\"Kiểu động cơ\":\"Flat-6 3.0L Twin-Turbo\",\"Dung tích (cc)\":\"2981\",\"Công suất\":\"450 PS (331 kW)\",\"Mô-men xoắn\":\"530 Nm\",\"Hộp số\":\"8 PDK (DCT)\",\"Dẫn động\":\"AWD\",\"0–100 km/h\":\"3.5 s (có Sport Chrono: 3.3 s)\",\"Tốc độ tối đa\":\"308 km/h\",\"Số chỗ\":\"2+2\",\"Ghi chú\":\"Số liệu theo cấu hình/tuỳ chọn\"}', '911 Carrera 4S là chiếc 911 cân bằng giữa hiệu năng và khả năng sử dụng hàng ngày, nổi bật với hệ dẫn động 4 bánh tăng độ bám.', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(17, '2015 Porsche 918 Spyder', 'Porsche', 'Hypercar', '130.000.000.000 VNĐ', '[\"https://platform.cstatic-images.com/in/v2/stock_photos/44c8e8dc-f5c1-4164-b7a1-b6b2faeff2dc/12446f50-d00b-4941-a014-1e4131f2fcb2.png\", \"https://cdn.dealeraccelerate.com/bagauction/11/2701/117857/1920x1440/2015-porsche-918-spyder-weissach-package\", \"https://cdn.motor1.com/images/mgl/ZBmGy/s1/2015-porsche-918-spyder.jpg\"]', NULL, 'https://sketchfab.com/models/f6d03ef13bf243c8b632ca7bacd8c0f3/embed', 'https://www.youtube.com/embed/bKEVDG6VEao', '{\"Nhiên liệu\":\"Hybrid (xăng + điện)\",\"Kiểu động cơ\":\"V8 4.6L + mô-tơ điện (PHEV)\",\"Dung tích (cc)\":\"4593\",\"Công suất\":\"887 PS (652 kW)\",\"Mô-men xoắn\":\"1280 Nm\",\"Hộp số\":\"DCT\",\"Dẫn động\":\"AWD\",\"0–100 km/h\":\"2.6 s\",\"Tốc độ tối đa\":\"345 km/h\",\"Số chỗ\":\"2\",\"Ghi chú\":\"Thông số hiệu năng theo công bố chính thức\"}', '918 Spyder là hypercar hybrid huyền thoại của Porsche, kết hợp công nghệ điện hoá và hiệu năng đường đua.', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(18, '2022 Porsche 718 Cayman GT4 RS', 'Porsche', 'Thể thao', '10.000.000.000 VNĐ', '[\"https://media.autoexpress.co.uk/image/private/s--X-WVjvBW--/f_auto,t_content-image-full-desktop@1/v1660821762/autoexpress/2022/08/Porsche%20718%20Cayman%20GT4%20RS%202022%20UK-19.jpg\", \"https://cdn-ds.com/blogs-media/sites/540/2022/02/04182237/2022-Porsche-718-Cayman-GT4-RS-B1_o.jpg\", \"https://www.topgear.com/sites/default/files/2022/10/_DSC9297FERRARI.jpg\"]', NULL, 'https://sketchfab.com/models/b1d87619f6174f10be47423fcd4de444/embed', 'https://www.youtube.com/embed/_ruyhTgEvh0', '{\"Nhiên liệu\":\"Xăng\",\"Kiểu động cơ\":\"Flat-6 4.0 NA\",\"Dung tích (cc)\":\"N/A\",\"Công suất\":\"500 PS\",\"Mô-men xoắn\":\"450 Nm\",\"Hộp số\":\"PDK\",\"Dẫn động\":\"RWD\",\"0–100 km/h\":\"3.4 s\",\"Tốc độ tối đa\":\"315 km/h\",\"Số chỗ\":\"2\",\"Ghi chú\":\"Thông số theo tài liệu/press/config của Porsche\"}', '718 Cayman GT4 RS là phiên bản tập trung track‑day, máy hút khí tự nhiên 4.0L cho cảm giác lái rất “đã”.', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(19, 'Toyota Fortuner 2021', 'Toyota', 'SUV', '1.200.000.000 VNĐ', '[\"https://bizweb.dktcdn.net/thumb/grande/100/388/878/products/01-legender-600x249-px-trang.png?v=1667202983057\", \"https://i1-vnexpress.vnecdn.net/2021/09/18/Fortuner3.jpg?w=2400&h=0&q=100&dpr=1&fit=crop&s=etO430xRY8j0-zsizYyTcQ&t=image\", \"https://www.peugeotthanhxuan.vn/wp-content/uploads/2023/09/toyota-fortuner-2022-thong-so-gia-lan-banh-mua-tra-gop-640x300.jpg\"]', NULL, 'https://sketchfab.com/models/a70b997f11b7482e9affbf318a508f85/embed', 'https://www.youtube.com/embed/QVRQeV0Af3Q', '{\"Nhiên liệu\":\"Diesel (tuỳ phiên bản)\",\"Kiểu động cơ\":\"2GD-FTV 2.4L (tuỳ phiên bản)\",\"Dung tích (cc)\":\"2393\",\"Công suất\":\"148 hp @ 3400 rpm\",\"Mô-men xoắn\":\"400 Nm @ 1600–2000 rpm\",\"Hộp số\":\"6AT (tuỳ phiên bản)\",\"Dẫn động\":\"RWD/4WD (tuỳ phiên bản)\",\"0–100 km/h\":\"N/A\",\"Tốc độ tối đa\":\"N/A\",\"Số chỗ\":\"7\",\"Ghi chú\":\"Fortuner có nhiều cấu hình xăng/dầu & 4x2/4x4\"}', 'Fortuner 2021 là SUV khung gầm rời bền bỉ, gầm cao, phù hợp gia đình và di chuyển đường dài.', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(20, '2021 Toyota RAV4 Prime Hybrid E-Four', 'Toyota', 'SUV (Hybrid/PHEV)', '2.800.000.000 VNĐ', '[\"https://i.gaw.to/vehicles/photos/40/23/402318-2021-toyota-rav4.jpg?1024x640\", \"https://www.thedrive.com/wp-content/uploads/images-by-url-td/content/2020/09/Toyota-RAV4-Prime-2021-004.jpg?quality=85\", \"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcrBbK-xK6u7_RCAFsFsMSwWDGfARk3ZDg1Q&s\"]', NULL, 'https://sketchfab.com/models/411da54827634c5abd462ab4e9e0eb34/embed', 'https://www.youtube.com/embed/GwLEYq5EMcY', '{\"Nhiên liệu\":\"Plug-in Hybrid (PHEV)\",\"Kiểu động cơ\":\"I4 2.5 + mô-tơ điện\",\"Dung tích (cc)\":\"2487\",\"Công suất\":\"302 hp (tổng hệ thống)\",\"Mô-men xoắn\":\"N/A\",\"Hộp số\":\"eCVT\",\"Dẫn động\":\"AWD (E-Four)\",\"0–100 km/h\":\"N/A\",\"Tốc độ tối đa\":\"N/A\",\"Số chỗ\":\"5\",\"Ghi chú\":\"Thông số thay đổi theo chuẩn đo & thị trường\"}', 'RAV4 Prime là bản PHEV mạnh mẽ, dẫn động E‑Four AWD, vừa tiết kiệm vừa tăng tốc tốt.', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(21, '2021 Toyota Corolla Cross', 'Toyota', 'Crossover', '900.000.000 VNĐ', '[\"https://toyotatanphu.vn/quannguyenphat/uploads/2022/06/vi-sao-toyota-corolla-cross-2021-hybrid-lai-duoc-yeu-thich-den-the.jpg.webp\", \"https://zestech.vn/wp-content/uploads/2020/12/Toyota-Corolla-Cross-1-e1607676398840.png\", \"https://static.wixstatic.com/media/f1e6af_34ad0a9f44f248909eeba9ee40c2f915~mv2.png/v1/fill/w_728,h_455,al_c,q_85,enc_avif,quality_auto/f1e6af_34ad0a9f44f248909eeba9ee40c2f915~mv2.png\"]', NULL, 'https://sketchfab.com/models/6412b1bba68848af88169be2c75e10a6/embed', 'https://www.youtube.com/embed/V4eBltiaHdY', '{\"Nhiên liệu\":\"Xăng/Hybrid (tuỳ phiên bản)\",\"Kiểu động cơ\":\"N/A\",\"Dung tích (cc)\":\"N/A\",\"Công suất\":\"N/A\",\"Mô-men xoắn\":\"N/A\",\"Hộp số\":\"N/A\",\"Dẫn động\":\"FWD\",\"0–100 km/h\":\"N/A\",\"Tốc độ tối đa\":\"N/A\",\"Số chỗ\":\"5\",\"Ghi chú\":\"Cần chốt đúng phiên bản (1.8 xăng hay Hybrid) để điền chuẩn tuyệt đối\"}', 'Corolla Cross 2021 là crossover đô thị gầm cao, thực dụng, rộng rãi và tiết kiệm, rất hợp đi phố.', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(22, '2021 Lamborghini Countach LPI 800-4', 'Lamborghini', 'Hypercar', '140.000.000.000 VNĐ', '[\"https://cafefcdn.com/203337114487263232/2021/8/14/2022-lamborghini-countach-lpi-801-16289047882511121538927.jpeg\", \"https://autopro8.mediacdn.vn/2021/8/19/lamborghini-countach-lpi-800-4-16293759300151207593843.jpg\", \"https://gearmoose.com/wp-content/uploads/2021/08/Lamborghini-Countach-LPI-800-4-1.jpg\"]', NULL, 'https://sketchfab.com/models/d76b94884432422b966d1a7f8815afb5/embed', 'https://www.youtube.com/embed/mUwWyTz97lE', '{\"Nhiên liệu\":\"Hybrid (mild-hybrid)\",\"Kiểu động cơ\":\"V12 6.5 + mild-hybrid\",\"Dung tích (cc)\":\"6498\",\"Công suất\":\"814 CV (599 kW)\",\"Mô-men xoắn\":\"N/A\",\"Hộp số\":\"N/A\",\"Dẫn động\":\"AWD\",\"0–100 km/h\":\"2.8 s\",\"Tốc độ tối đa\":\"355 km/h\",\"Số chỗ\":\"2\",\"Ghi chú\":\"Thông số theo trang lịch sử/tech specs của Lamborghini\"}', 'Countach LPI 800‑4 là mẫu siêu xe giới hạn, lấy cảm hứng Countach cổ điển và kết hợp công nghệ hybrid hiện đại.', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(23, '2017 Lamborghini Huracan Performante', 'Lamborghini', 'Siêu xe', '21.000.000.000 VNĐ', '[\"https://autopro8.mediacdn.vn/2017/lamborghini-huracan-performante-geneva-17-1489225549798.jpg\", \"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqoxhUEWPFhJlCm4EIgEkDY5CDIoU5fpM7Jg&s\", \"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6flRUFPWcsK0QFBVLnXEi-p4X6H8IImHeSw&s\"]', NULL, 'https://sketchfab.com/models/c6458058491f4a1c93afe0dcba17d421/embed', 'https://www.youtube.com/embed/-Kh9SGVn9vQ', '{\"Nhiên liệu\":\"Xăng\",\"Kiểu động cơ\":\"V10 5.2 NA\",\"Dung tích (cc)\":\"5204\",\"Công suất\":\"640 CV (470 kW)\",\"Mô-men xoắn\":\"600 Nm\",\"Hộp số\":\"7 DCT\",\"Dẫn động\":\"AWD\",\"0–100 km/h\":\"2.9 s\",\"Tốc độ tối đa\":\">325 km/h\",\"Số chỗ\":\"2\",\"Ghi chú\":\"Số liệu theo công bố/press của Lamborghini\"}', 'Huracán Performante nổi bật với gói khí động học tối ưu, khả năng vào cua và tăng tốc ấn tượng.', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(24, '2019 Lamborghini Aventador SVJ', 'Lamborghini', 'Siêu xe', '65.000.000.000 VNĐ', '[\"https://www.rollsroycelongisland.com/imagetag/2678/main/l/Used-2019-Lamborghini-Aventador-LP-770-4-SVJ-1577725111.jpg\", \"https://cdn.dealeraccelerate.com/pinnacle/1/433/25424/1920x1440/2021-lamborghini-aventador-svj-roadster\", \"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw8hsAWTC7ykeNA7KDRBcpMeXYL2KLzt50Tg&s\"]', NULL, 'https://sketchfab.com/models/a69609425ed14c9aabf433ccb6ea8298/embed', 'https://www.youtube.com/embed/viW44cUfxCE', '{\"Nhiên liệu\":\"Xăng\",\"Kiểu động cơ\":\"V12 6.5 NA\",\"Dung tích (cc)\":\"6498\",\"Công suất\":\"770 CV (566 kW)\",\"Mô-men xoắn\":\"N/A\",\"Hộp số\":\"N/A\",\"Dẫn động\":\"AWD\",\"0–100 km/h\":\"2.8 s\",\"Tốc độ tối đa\":\">350 km/h\",\"Số chỗ\":\"2\",\"Ghi chú\":\"Thông số theo trang lịch sử/tech specs của Lamborghini\"}', 'Aventador SVJ là bản hiệu năng cao nhất của dòng Aventador, V12 hút khí tự nhiên và khí động học chủ động ALA.', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(25, '2021 Ferrari SF90 Spider', 'Ferrari', 'Siêu xe', '52.000.000.000 VNĐ', '[\"https://www.europeanprestige.co.uk/blobs/stock/3/images/0b055fde-c744-40a4-b725-d3579e9d1212/1j6a3848.jpg?width=2000&height=1333\",\"https://www.europeanprestige.co.uk/blobs/stock/3/images/ce07a237-4bcb-4719-b3a9-2bec5fa28ec9/1j6a3867.jpg?width=2000&height=1333\",\"https://media.drive.com.au/obj/tx_q:50,rs:auto:1920:1080:1/driveau/upload/cms/uploads/qic0er4e3wu98t53ojhp\"]', NULL, 'https://sketchfab.com/models/94a830f22c974dc2a8d437fab830456f/embed', 'https://www.youtube.com/embed/ioqgCQBUDaY', '{\"Nhiên liệu\":\"Plug-in Hybrid (PHEV)\",\"Kiểu động cơ\":\"V8 4.0 Twin-Turbo + 3 mô-tơ điện\",\"Dung tích (cc)\":\"3990\",\"Công suất\":\"1000 cv\",\"Mô-men xoắn\":\"800 Nm\",\"Hộp số\":\"8 DCT\",\"Dẫn động\":\"AWD (eAWD)\",\"0–100 km/h\":\"2.5 s\",\"Tốc độ tối đa\":\"340 km/h\",\"Số chỗ\":\"2\",\"Ghi chú\":\"Số liệu tổng hợp từ Ferrari + tài liệu kỹ thuật/đại lý\"}', 'SF90 Spider là siêu xe PHEV mui trần của Ferrari, kết hợp sức mạnh điện hoá và hiệu năng cực cao.', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(26, '2025 Ferrari 12Cilindri Spider', 'Ferrari', 'Siêu xe', '60.000.000.000 VNĐ', '[\"https://hips.hearstapps.com/hmg-prod/images/2025-ferrari-12cilindri-spider-115-67b642530c6cf.jpg?crop=0.701xw:0.590xh;0.106xw,0.359xh&resize=2048:*\",\"https://hips.hearstapps.com/hmg-prod/images/2025-ferrari-12cilindri-spider-112-67b6424e8643d.jpg?crop=0.671xw:0.566xh;0.0224xw,0.434xh&resize=1200:*\", \"https://www.ferrarisiliconvalley.com/static/dealer-20428/New_Ferrari_V12_ext_01_spider_1ea6bc80-c7f4-4ae3-a0d6-ce6aeb6a97bb.webp\"]', NULL, 'https://sketchfab.com/models/62adb79968234dd2ae7819f647502d8b/embed', 'https://www.youtube.com/embed/X2ZJGDmaNy0', '{\"Nhiên liệu\":\"Xăng\",\"Kiểu động cơ\":\"V12 65° NA (dry sump)\",\"Dung tích (cc)\":\"6496\",\"Công suất\":\"830 cv @ 9250 rpm\",\"Mô-men xoắn\":\"678 Nm @ 7250 rpm\",\"Hộp số\":\"8 DCT\",\"Dẫn động\":\"RWD\",\"0–100 km/h\":\"2.9 s\",\"Tốc độ tối đa\":\">340 km/h\",\"Số chỗ\":\"2\",\"Ghi chú\":\"Theo bảng TECHNICAL SPECIFICATIONS (press kit)\"}', 'Ferrari 12Cilindri Spider là mẫu V12 mui trần mới, tập trung cảm giác lái và phong cách grand touring sang trọng.', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(27, '2017 Ferrari J50', 'Ferrari', 'Siêu xe', '180.000.000.000 VNĐ', '[\"https://xedoisong.vn/uploads/20221025/xedoisong_ferrari_j50_targa_limited_edition_h1_qczd.jpg\", \"https://i.redd.it/biaeo8nc4l481.jpg\", \"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHvv97BM2xplfWBNzqnHh9HBYQM-WbI2QyRA&s\"]', NULL, 'https://sketchfab.com/models/75fa17b49980429685ca3b92c91ab73f/embed', 'https://www.youtube.com/embed/uv3TkT4txz0', '{\"Nhiên liệu\":\"Xăng\",\"Kiểu động cơ\":\"V8 3.9 Twin-Turbo (bản đặc biệt dựa trên 488 Spider)\",\"Dung tích (cc)\":\"3902\",\"Công suất\":\"690 cv\",\"Mô-men xoắn\":\"N/A\",\"Hộp số\":\"N/A\",\"Dẫn động\":\"RWD\",\"0–100 km/h\":\"N/A\",\"Tốc độ tối đa\":\"N/A\",\"Số chỗ\":\"2\",\"Ghi chú\":\"Ferrari công bố công suất 690 cv; các số liệu khác ít khi công bố chính thức\"}', 'Ferrari J50 là phiên bản đặc biệt sản xuất giới hạn, thiết kế độc đáo và hướng tới các nhà sưu tầm.', '0000-00-00 00:00:00', '0000-00-00 00:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `passwordHash` varchar(255) NOT NULL,
  `role` enum('user','admin') DEFAULT 'user',
  `createdAt` datetime NOT NULL DEFAULT current_timestamp(),
  `updatedAt` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `phone`, `address`, `passwordHash`, `role`, `createdAt`, `updatedAt`) VALUES
(1, 'Thành Duy Nguyễn', 'bipbeo123456@gmail.com', '0123456789', 'Hà Nội', '$2b$10$uJ4dQRSLQ8YYjmDGezlZfePGzjYf9Db4.bS8x7.Synhb4ku/tFaCW', 'user', '2025-12-20 08:48:10', '2025-12-20 16:32:46'),
(2, 'admin', 'admin@gmail.com', NULL, NULL, '$2b$10$OvsE6ebsxcPMMvHHbU9BsuTc3CNQu5QntcEXGAir4fkROm8yoj/JC', 'admin', '2025-12-20 10:06:25', '2025-12-20 17:06:42');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `bookings`
--
ALTER TABLE `bookings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_booking` (`carId`,`date`,`timeSlot`),
  ADD UNIQUE KEY `carId_date_timeSlot_unique` (`carId`,`date`,`timeSlot`),
  ADD KEY `idx_userId` (`userId`),
  ADD KEY `idx_carId` (`carId`),
  ADD KEY `idx_date` (`date`),
  ADD KEY `idx_status` (`status`);

--
-- Indexes for table `cars`
--
ALTER TABLE `cars`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_email` (`email`),
  ADD KEY `idx_email` (`email`),
  ADD KEY `idx_role` (`role`),
  ADD KEY `idx_phone` (`phone`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `bookings`
--
ALTER TABLE `bookings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `cars`
--
ALTER TABLE `cars`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `bookings`
--
ALTER TABLE `bookings`
  ADD CONSTRAINT `bookings_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `bookings_ibfk_2` FOREIGN KEY (`carId`) REFERENCES `cars` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
