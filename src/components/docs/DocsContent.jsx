import React, { useEffect, useRef } from 'react';
import CodeBlock from './CodeBlock';
import { 
  AlertTriangle, Info, CheckCircle, Shield, Key, Lock, Copy, 
  Server, Globe, Terminal, Activity, Layers, Database, 
  RefreshCw, AlertOctagon, FileText, Zap, ChevronRight, Box
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Section = ({ id, title, icon: Icon, children, className = "" }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    gsap.fromTo(el, 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, []);

  return (
    <section id={id} ref={sectionRef} className={`scroll-mt-32 mb-24 border-b border-white/5 pb-16 last:border-0 ${className}`}>
      <div className="flex items-center gap-4 mb-8 group">
        <div className="w-14 h-14 rounded-2xl bg-accent-1/10 flex items-center justify-center border border-accent-1/20 shadow-[0_0_30px_rgba(74,184,255,0.1)] group-hover:scale-110 transition-transform duration-500">
          {Icon && <Icon className="w-7 h-7 text-accent-1" />}
        </div>
        <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight group-hover:text-accent-1 transition-colors duration-300">{title}</h2>
      </div>
      <div className="space-y-6 text-lg text-text-muted leading-relaxed">
        {children}
      </div>
    </section>
  );
};

const DocsContent = () => {
  return (
    <div className="max-w-[900px]">
      {/* Introduction */}
      <Section id="introduction" title="Introduction" icon={Globe}>
        <p>
          <strong>NovaAuth</strong> is a secure, scalable, and developer-first authentication infrastructure designed for modern SaaS applications. 
          It abstracts away the complexities of identity management, providing a complete suite of tools for 
          <span className="text-white font-medium"> authentication</span>, 
          <span className="text-white font-medium"> authorization</span>, and 
          <span className="text-white font-medium"> user management</span>.
        </p>
        <p>
          Built on a <strong>stateless JWT architecture</strong> with rotating refresh tokens, NovaAuth ensures high performance without compromising security. 
          It integrates seamlessly with React, Node.js, Python, and Go, offering SDKs that handle the heavy lifting.
        </p>
        
        <div className="my-10 p-8 rounded-2xl bg-[#0D1117] border border-white/10 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-1/5 rounded-full blur-[80px] group-hover:bg-accent-1/10 transition-colors duration-700"></div>
          <h4 className="text-sm font-mono text-accent-1 mb-6 uppercase tracking-widest flex items-center gap-2">
            <Activity className="w-4 h-4" /> Request Lifecycle
          </h4>
          <div className="font-mono text-xs md:text-sm leading-loose text-text-muted overflow-x-auto">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <span className="text-green-400 font-bold">Client</span> 
                <span className="text-white/20">──────▶</span> 
                <span className="bg-white/10 px-3 py-1.5 rounded-lg text-white border border-white/5 shadow-lg">Request (w/ Bearer Token)</span>
                <span className="text-white/20">──────▶</span> 
                <span className="text-accent-1 font-bold">NovaAuth Middleware</span>
              </div>
              <div className="pl-[240px] flex flex-col gap-3 border-l-2 border-white/5 ml-8 py-4 my-2 relative">
                <div className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-white/20"></div>
                <div className="absolute left-[-5px] bottom-0 w-2 h-2 rounded-full bg-white/20"></div>
                <div className="flex items-center gap-3 group/step">
                  <span className="text-white/20 group-hover/step:text-accent-1 transition-colors">├─</span>
                  <span className="text-yellow-400 bg-yellow-400/5 px-2 py-0.5 rounded border border-yellow-400/10">1. Validate Signature (RS256)</span>
                </div>
                <div className="flex items-center gap-3 group/step">
                  <span className="text-white/20 group-hover/step:text-accent-1 transition-colors">├─</span>
                  <span className="text-yellow-400 bg-yellow-400/5 px-2 py-0.5 rounded border border-yellow-400/10">2. Check Expiration (exp)</span>
                </div>
                <div className="flex items-center gap-3 group/step">
                  <span className="text-white/20 group-hover/step:text-accent-1 transition-colors">└─</span>
                  <span className="text-yellow-400 bg-yellow-400/5 px-2 py-0.5 rounded border border-yellow-400/10">3. Verify Permissions (RBAC)</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-green-400 font-bold">Client</span> 
                <span className="text-white/20">◀──────</span> 
                <span className="bg-white/10 px-3 py-1.5 rounded-lg text-white border border-white/5 shadow-lg">Response (Data)</span>
                <span className="text-white/20">◀──────</span> 
                <span className="text-accent-1 font-bold">Protected API</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Getting Started */}
      <Section id="getting-started" title="Getting Started" icon={Zap}>
        <p>
          Integrating NovaAuth takes less than 5 minutes. We provide official SDKs for major platforms to streamline the process.
        </p>
        
        <div className="glass-card p-6 rounded-xl border border-white/10 mb-8 bg-gradient-to-br from-white/5 to-transparent hover:border-accent-1/30 transition-colors duration-300">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2 text-white uppercase tracking-wider">
            <Info className="w-4 h-4 text-accent-1" /> Base URL
          </h3>
          <div className="flex items-center justify-between bg-black/40 p-4 rounded-lg border border-white/5">
            <code className="text-accent-1 font-mono text-sm">https://api.novaauth.com/v1</code>
            <div className="flex gap-2 items-center bg-green-500/10 px-2 py-1 rounded border border-green-500/20">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] text-green-500 font-bold uppercase tracking-wide">Online</span>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white mt-10 mb-6 flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm">1</span>
          Installation
        </h3>
        <CodeBlock 
          language="bash" 
          title="Terminal"
          code="npm install @novaauth/node @novaauth/react" 
        />

        <h3 className="text-2xl font-bold text-white mt-10 mb-6 flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm">2</span>
          Configuration
        </h3>
        <p className="mb-4">
          Initialize the SDK with your API keys found in the dashboard. It is recommended to store these in your environment variables.
        </p>
        <CodeBlock 
          language="javascript" 
          title="config/auth.js"
          code={`import { NovaAuth } from '@novaauth/node';

// Initialize the SDK
export const auth = new NovaAuth({
  apiKey: process.env.NOVA_API_KEY,     // sk_live_...
  projectId: process.env.NOVA_PROJECT_ID // prj_...
});`} 
        />
      </Section>

      {/* Authentication System */}
      <Section id="authentication" title="Authentication" icon={Lock}>
        <p>
          NovaAuth supports multiple authentication strategies including Email/Password, Social Login (OAuth), and Magic Links.
        </p>

        <div className="grid md:grid-cols-2 gap-6 my-8">
          <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-accent-1/30 transition-colors">
            <h4 className="font-bold text-white mb-2">Access Tokens</h4>
            <p className="text-sm text-text-muted">Short-lived JWTs (15 min) used to access protected resources. Stored in memory.</p>
          </div>
          <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-accent-1/30 transition-colors">
            <h4 className="font-bold text-white mb-2">Refresh Tokens</h4>
            <p className="text-sm text-text-muted">Long-lived opaque tokens (7 days) used to obtain new access tokens. HttpOnly Cookie.</p>
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mb-4">Login Flow</h3>
        <CodeBlock 
          language="javascript" 
          title="Login Handler"
          code={`// POST /api/login
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  
  try {
    const { session, user } = await auth.login({ email, password });
    
    // Set HttpOnly Cookie
    res.cookie('refresh_token', session.refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict'
    });

    res.json({ accessToken: session.accessToken, user });
  } catch (error) {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});`} 
        />
      </Section>

      {/* Two-Factor Auth */}
      <Section id="two-factor" title="2FA & Security" icon={Shield}>
        <div className="bg-yellow-500/5 border border-yellow-500/20 p-6 rounded-xl mb-8 flex gap-5 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-500"></div>
          <AlertTriangle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-bold text-yellow-500 mb-2 text-lg">Critical Security Warning</h4>
            <p className="text-text-muted leading-relaxed text-sm">
              TOTP secrets are sensitive. Never send the secret key to the client after the initial setup. 
              Always verify codes on the server side to prevent replay attacks.
            </p>
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mb-4">Enabling 2FA</h3>
        <p className="mb-4">
          The flow involves generating a secret, showing a QR code, and verifying the first token.
        </p>
        <CodeBlock 
          language="javascript" 
          title="Enable 2FA"
          code={`const setup = await auth.mfa.generateSecret(userId);
// Returns: { secret: "...", qrCode: "data:image/png..." }

// Verify and Activate
await auth.mfa.activate({
  userId,
  token: "123456", // Code from Authenticator App
  secret: setup.secret
});`} 
        />
      </Section>

      {/* Sessions */}
      <Section id="sessions" title="Session Management" icon={Activity}>
        <p>
          NovaAuth provides granular control over user sessions. You can list all active devices for a user and revoke specific sessions remotely.
        </p>
        
        <div className="overflow-hidden rounded-xl border border-white/10 shadow-2xl my-8">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-text-muted uppercase tracking-wider font-semibold text-xs">
              <tr>
                <th className="p-4 border-b border-white/10">Property</th>
                <th className="p-4 border-b border-white/10">Description</th>
                <th className="p-4 border-b border-white/10">Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 bg-[#0D1117]">
              <tr>
                <td className="p-4 font-mono text-accent-1">id</td>
                <td className="p-4 text-text-muted">Unique session identifier</td>
                <td className="p-4 text-white/50 font-mono">string</td>
              </tr>
              <tr>
                <td className="p-4 font-mono text-accent-1">device_info</td>
                <td className="p-4 text-text-muted">Parsed User-Agent (OS, Browser)</td>
                <td className="p-4 text-white/50 font-mono">object</td>
              </tr>
              <tr>
                <td className="p-4 font-mono text-accent-1">last_active</td>
                <td className="p-4 text-text-muted">Timestamp of last request</td>
                <td className="p-4 text-white/50 font-mono">ISO 8601</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      {/* API Keys */}
      <Section id="api-keys" title="API Keys" icon={Key}>
        <p>
          For machine-to-machine communication, use API Keys. Keys are scoped and can be rotated without downtime.
        </p>
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 bg-[#0D1117] p-4 rounded-lg border border-white/10 flex items-center justify-between group hover:border-accent-1/50 transition-colors">
            <code className="text-accent-1 font-mono">Authorization: Api-Key sk_live_51Mz...</code>
            <Copy className="w-4 h-4 text-text-muted cursor-pointer hover:text-white transition-colors" />
          </div>
        </div>
      </Section>

      {/* RBAC */}
      <Section id="rbac" title="RBAC & Permissions" icon={Layers}>
        <p>
          Role-Based Access Control is built-in. Define roles in your dashboard and check them in your code.
        </p>
        <CodeBlock 
          language="javascript" 
          title="Middleware Example"
          code={`// Protect route with specific permission
app.delete('/users/:id', 
  auth.protect(), 
  auth.hasPermission('users:delete'), 
  (req, res) => {
    // Delete user logic
  }
);`} 
        />
      </Section>

      {/* Audit Logs */}
      <Section id="audit-logs" title="Audit Logs" icon={FileText}>
        <p>
          Every write action is recorded in an immutable audit log. This is crucial for compliance (SOC2, HIPAA).
        </p>
        <CodeBlock 
          language="json" 
          title="Log Event Structure"
          code={`{
  "id": "evt_8823",
  "action": "settings.update",
  "actor": {
    "id": "usr_123",
    "type": "user",
    "ip": "192.168.1.5"
  },
  "target": "project_settings",
  "changes": {
    "mfa_enabled": { "old": false, "new": true }
  },
  "timestamp": "2023-11-22T10:00:00Z"
}`} 
        />
      </Section>

      {/* Token Rotation */}
      <Section id="token-rotation" title="Token Rotation" icon={RefreshCw}>
        <p>
          We use a <strong>Compare-and-Set (CAS)</strong> strategy for refresh tokens.
        </p>
        <ul className="list-disc list-inside space-y-3 text-text-muted ml-4 mt-4 mb-6">
          <li>When a refresh token is used, it is invalidated immediately.</li>
          <li>A new refresh token is issued to the client.</li>
          <li><strong className="text-white">Replay Protection:</strong> If an old token is used again, the system assumes theft and revokes the entire token family, forcing the user to re-login.</li>
        </ul>
      </Section>

      {/* Rate Limits */}
      <Section id="rate-limits" title="Rate Limits" icon={AlertOctagon}>
        <p>
          API limits are enforced to ensure stability. You will receive standard headers with every response.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {['Limit', 'Remaining', 'Reset'].map((item) => (
            <div key={item} className="bg-white/5 border border-white/10 p-4 rounded-lg text-center">
              <div className="text-xs text-text-muted uppercase tracking-wider mb-1">X-RateLimit-{item}</div>
              <div className="text-xl font-mono text-white font-bold">
                {item === 'Limit' ? '1000' : item === 'Remaining' ? '998' : '169800'}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Error Codes */}
      <Section id="errors" title="Error Codes" icon={AlertTriangle}>
        <div className="space-y-4">
          {[
            { code: 400, error: 'invalid_request', desc: 'Missing required parameters.' },
            { code: 401, error: 'authentication_failed', desc: 'Invalid API key or token.' },
            { code: 403, error: 'permission_denied', desc: 'User lacks required role.' },
            { code: 429, error: 'rate_limit_exceeded', desc: 'Too many requests.' }
          ].map((err) => (
            <div key={err.code} className="flex items-center gap-4 p-4 rounded-lg bg-white/5 border border-white/10">
              <span className={`font-mono font-bold ${err.code >= 500 ? 'text-red-400' : 'text-yellow-400'}`}>{err.code}</span>
              <span className="font-mono text-sm text-white">{err.error}</span>
              <span className="text-sm text-text-muted ml-auto">{err.desc}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Security Overview */}
      <Section id="security" title="Security Overview" icon={Shield}>
        <p>
          Security is at the core of NovaAuth. We employ industry-standard practices to protect your data.
        </p>
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          {[
            'TLS 1.3 Encryption', 'Argon2id Password Hashing', 
            'CSRF Protection (SameSite)', 'Encrypted at Rest (AES-256)',
            'Brute Force Protection', 'Regular Pen-Testing'
          ].map((item) => (
            <div key={item} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-sm text-white">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* SDK Examples */}
      <Section id="sdk-examples" title="SDK Examples" icon={Terminal}>
        <p className="mb-6">
          Complete examples for common scenarios.
        </p>
        <CodeBlock 
          language="javascript" 
          title="React Hook: useAuth"
          code={`import { useAuth } from '@novaauth/react';

const Profile = () => {
  const { user, isLoading, logout } = useAuth();

  if (isLoading) return <Spinner />;

  return (
    <div>
      <h1>Welcome, {user.name}</h1>
      <button onClick={logout}>Sign Out</button>
    </div>
  );
};`} 
        />
      </Section>

      {/* Final CTA */}
      <section className="mt-32 py-20 rounded-3xl bg-gradient-to-r from-accent-1/10 to-accent-2/10 border border-white/10 text-center relative overflow-hidden group">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent-1/10 via-transparent to-transparent blur-2xl group-hover:opacity-75 transition-opacity duration-700"></div>
        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Ready to secure your app?</h2>
          <p className="text-text-muted mb-10 text-lg max-w-xl mx-auto">
            Join thousands of developers building secure applications with NovaAuth.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition-all hover:scale-105 shadow-xl">
              Get Started for Free
            </button>
            <button className="px-8 py-4 rounded-full bg-black border border-white/20 text-white hover:bg-white/10 transition-all hover:scale-105">
              View Full API Reference
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DocsContent;
