import type { AnatomyLayer } from "./types";

// Built from the verified "Facts about Payecards code" in CONTRACT.md.
// Snippets are short, simplified and illustrative: they show the shape of the
// architecture, not the employer's code. All stay approved:false until Gideon signs off.
export const anatomy: AnatomyLayer[] = [
  {
    n: "01",
    label: "Interface",
    title: "Views built from finished designs",
    body:
      "Each screen is a Stacked view that only renders state and forwards taps. One busy flag drives the loading shimmer for the whole dashboard, so the screen never half-loads.",
    snippet: {
      lang: "dart",
      approved: false,
      code: `// simplified
class HomeView extends StackedView<HomeViewModel> {
  @override
  Widget builder(context, model, child) {
    if (model.isBusy) return const HomeShimmer();
    return BalanceCard(balance: model.balance);
  }

  @override
  HomeViewModel viewModelBuilder(context) => HomeViewModel();
}`,
    },
  },
  {
    n: "02",
    label: "State",
    title: "ViewModels that own the screen",
    body:
      "MVVM with Stacked. The Home ViewModel pulls about nine services from a locator and loads around eleven independent requests in parallel under a single busy state.",
    snippet: {
      lang: "dart",
      approved: false,
      code: `// simplified
class HomeViewModel extends BaseViewModel {
  final _wallets = locator<WalletService>();
  final _cards = locator<CardService>();

  Future<void> init() => runBusyFuture(Future.wait([
        _wallets.fetchBalance(),
        _cards.fetchCards(),
        // ...the rest of the dashboard
      ]));
}`,
    },
  },
  {
    n: "03",
    label: "Services",
    title: "Data, push and KYC capture",
    body:
      "Services wrap the API, wallets, cards and transfers. A push from Firebase Messaging triggers a quiet refresh with no shimmer. Retaken KYC images are deleted from disk and memory, which fixed duplicate and stale files.",
    snippet: {
      lang: "dart",
      approved: false,
      code: `// simplified
Future<void> resetCapture() async {
  await prefs.removeKycKeys();
  await mediaStore.deleteMany(capturedFiles);
  frontImage = null;
  backImage = null;
  notifyListeners();
}`,
    },
  },
  {
    n: "04",
    label: "Delivery",
    title: "Stores plus over-the-air patches",
    body:
      "Both apps ship to the App Store and Google Play from one Flutter codebase each. Shorebird code push lets small Dart fixes reach users without waiting for a new store release.",
  },
];
