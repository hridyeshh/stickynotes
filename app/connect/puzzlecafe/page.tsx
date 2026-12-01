import { allowPuzzlecafe } from "@/app/actions";
import { Brand } from "@/components/layout";
import { load, type Me } from "@/lib/data";
import { PUZZLECAFE_URL } from "@/lib/site";

export const metadata = { title: "Allow puzzlecafe · stickynotes" };

// puzzlecafe's Connect lands here with a signed state (its server made it). Signed out, middleware sends the reader
// through /signin and back, which makes the account if they have none. Allow asks the API for a one-time code and sends
// the browser back to puzzlecafe with it; puzzlecafe's server trades the code for a grant.
export default async function ConnectPuzzlecafe({ searchParams }: { searchParams: Promise<{ state?: string; error?: string }> }) {
  const [{ state, error }, me] = await Promise.all([searchParams, load<Me>("/api/v1/me")]);

  return (
    <div className="auth-page">
      <Brand />
      <div className="auth-card consent">
        <div className="consent-apps" aria-hidden="true">
          <img src="/apps/puzzlecafe.png" alt="" width={44} height={44} />
          <i /><i /><i />
          <img src="/icon.png" alt="" width={44} height={44} />
        </div>
        <h1>puzzlecafe would like to add notes to your stickynotes</h1>
        <p className="text-muted">Signed in as {me.email}</p>
        <h2>It will be able to</h2>
        <ul>
          <li>Make one topic, <i>Fun fact · Topic of the day</i></li>
          <li>Add notes there each time you tap Make notes</li>
        </ul>
        <h2>It won&apos;t be able to</h2>
        <ul className="consent-not">
          <li>Read or change your other notes and topics</li>
          <li>See your Google account</li>
        </ul>
        {!state ? (
          <p className="auth-error" role="alert">This link is missing its details. Go back to puzzlecafe and press Connect again.</p>
        ) : error ? (
          <p className="auth-error" role="alert">That didn&apos;t go through. Try again, or start again from puzzlecafe.</p>
        ) : null}
        <form action={allowPuzzlecafe} className="consent-acts">
          <input type="hidden" name="state" value={state ?? ""} />
          <a href={`${PUZZLECAFE_URL}/?topic`} className="btn btn-secondary">Cancel</a>
          <button className="btn btn-primary" disabled={!state}>Allow</button>
        </form>
      </div>
      <p className="auth-fine">You can disconnect puzzlecafe any time, in Settings here or from puzzlecafe.</p>
    </div>
  );
}
