import { NextRequest, NextResponse } from 'next/server';
import { aiGateway } from '@/lib/ai/ai-gateway';

export async function GET(req: NextRequest) {
  try {
    const providers = aiGateway.getAllProvidersInfo();
    return NextResponse.json({
      success: true,
      providers,
      totalDetected: providers.length,
      activeCount: providers.filter(p => p.isEnabled && p.stats.healthStatus !== 'Disabled').length,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to fetch AI providers.' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { providerId, isEnabled, priority, resetHealth } = body;

    if (!providerId) {
      return NextResponse.json({ success: false, error: 'providerId is required.' }, { status: 400 });
    }

    const updated = aiGateway.updateProviderConfig(providerId, {
      isEnabled,
      priority,
      resetHealth,
    });

    if (!updated) {
      return NextResponse.json({ success: false, error: 'Provider not found.' }, { status: 404 });
    }

    const providers = aiGateway.getAllProvidersInfo();
    return NextResponse.json({
      success: true,
      message: 'Provider settings updated successfully.',
      providers,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to update provider.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, providerId } = body;

    if (action === 'test' || action === 'probe') {
      if (!providerId) {
        return NextResponse.json({ success: false, error: 'providerId is required for probe.' }, { status: 400 });
      }

      const probeResult = await aiGateway.probeProvider(providerId);
      const providers = aiGateway.getAllProvidersInfo();

      return NextResponse.json({
        success: true,
        probe: probeResult,
        providers,
      });
    }

    return NextResponse.json({ success: false, error: 'Invalid action.' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to execute provider action.' },
      { status: 500 }
    );
  }
}
