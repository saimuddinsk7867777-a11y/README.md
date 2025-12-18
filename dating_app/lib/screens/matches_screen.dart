import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

class MatchesScreen extends StatelessWidget {
  const MatchesScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final matches = [
      {'id': '1', 'name': 'Jessica', 'image': '', 'message': 'Hey! How are you?'},
      {'id': '2', 'name': 'Emily', 'image': '', 'message': 'Loved your profile!'},
    ];

    return Scaffold(
      appBar: AppBar(
        title: const Text('Matches'),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back),
          onPressed: () => context.go('/home'),
        ),
      ),
      body: ListView.builder(
        itemCount: matches.length,
        itemBuilder: (context, index) {
          final match = matches[index];
          return ListTile(
            leading: CircleAvatar(
              backgroundColor: Colors.pink[100],
              child: Text(match['name']![0]),
            ),
            title: Text(match['name']!, style: const TextStyle(fontWeight: FontWeight.bold)),
            subtitle: Text(match['message']!),
            onTap: () {
              context.push('/chat/${match['id']}');
            },
          );
        },
      ),
    );
  }
}
