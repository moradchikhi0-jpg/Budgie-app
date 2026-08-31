import 'package:flutter/material.dart';

void main() => runApp(const BudgieApp());

class BudgieApp extends StatelessWidget {
  const BudgieApp({super.key});
  
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'رفيق البادجي',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(primarySwatch: Colors.green),
      home: const HomeScreen(),
    );
  }
}

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});
  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  int _pageIndex = 0;
  
  final List<Widget> _pages = [
    const HomePage(),
    const ScanPage(),
    const MutationsPage(),
    const DiseasesPage(),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: _pages[_pageIndex],
      bottomNavigationBar: BottomNavigationBar(
        currentIndex: _pageIndex,
        onTap: (i) => setState(() => _pageIndex = i),
        items: const [
          BottomNavigationBarItem(icon: Icon(Icons.home), label: 'الرئيسية'),
          BottomNavigationBarItem(icon: Icon(Icons.camera), label: 'الماسح'),
          BottomNavigationBarItem(icon: Icon(Icons.pets), label: 'الطفرات'),
          BottomNavigationBarItem(icon: Icon(Icons.medical), label: 'الأمراض'),
        ],
      ),
    );
  }
}

// الصفحة الرئيسية
class HomePage extends StatelessWidget {
  const HomePage({super.key});
  
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('رفيق البادجي'), backgroundColor: Colors.green),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.flutter_dash, size: 100, color: Colors.green),
            const SizedBox(height: 20),
            const Text('مرحباً بك!', style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
            const SizedBox(height: 10),
            ElevatedButton(
              onPressed: () {},
              child: const Text('تحليل الطائر'),
            ),
          ],
        ),
      ),
    );
  }
}

// صفحة الماسح (بسيطة)
class ScanPage extends StatelessWidget {
  const ScanPage({super.key});
  
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('ماسح الطفرات')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Container(
              width: 250,
              height: 250,
              decoration: BoxDecoration(
                border: Border.all(color: Colors.green, width: 4),
                borderRadius: BorderRadius.circular(20),
              ),
              child: const Icon(Icons.camera_alt, size: 80, color: Colors.grey),
            ),
            const SizedBox(height: 20),
            ElevatedButton.icon(
              onPressed: () {
                // هنا لاحقاً نضيف الكاميرا
              },
              icon: const Icon(Icons.camera),
              label: const Text('التقاط صورة'),
            ),
          ],
        ),
      ),
    );
  }
}

// صفحة الطفرات
class MutationsPage extends StatelessWidget {
  const MutationsPage({super.key});
  
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('الطفرات')),
      body: ListView(
        children: const [
          ListTile(title: Text('أخضر'), trailing: Icon(Icons.arrow_forward)),
          ListTile(title: Text('أزرق'), trailing: Icon(Icons.arrow_forward)),
          ListTile(title: Text('لوتينو'), trailing: Icon(Icons.arrow_forward)),
        ],
      ),
    );
  }
}

// صفحة الأمراض
class DiseasesPage extends StatelessWidget {
  const DiseasesPage({super.key});
  
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('الأمراض')),
      body: ListView(
        children: const [
          ListTile(title: Text('PBFD'), subtitle: Text('تساقط الريش')),
          ListTile(title: Text('الجرب'), subtitle: Text('قشور على المنقار')),
        ],
      ),
    );
  }
}
