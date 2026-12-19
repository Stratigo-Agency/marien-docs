# Create an Account in Monitoring

<figure class="walkthrough">
  <video controls preload="none" playsinline poster="/videos/creating-an-account.jpg">
    <source src="/videos/creating-an-account.mp4" type="video/mp4">
  </video>
  <figcaption>35-second video, no sound</figcaption>
</figure>

**Monitoring** is the Marien team's own app, at **monitoring.marien.co.id**. The team uses it to make accounts for new customers and to look after their screens. Customers never see it: they use the CMS.

This page shows how to make a new account for a customer, so they can sign in to the CMS and connect their screens.

## Who can make accounts

Only the **main user** of a staff account can use Monitoring. What you can make depends on your account type:

| Your account | You can make |
|---|---|
| Owner | Admin, technician and client accounts |
| Admin | Client accounts |
| Technician | Client accounts |

A **client** is a customer. That's the account you'll make most of the time.

## Make a new account

**1.** Sign in at **monitoring.marien.co.id** and open **Accounts**. You'll see every account you look after. Click **New account** at the top right.

![The Accounts page in Monitoring](images/monitoring/01-accounts.png)

!!! tip "Not sure which type to pick?"
    Click the **?** next to the **Accounts** title. It shows what each type of account is for and what it can do.

    ![What each type of account can do](images/monitoring/02-account-types.png)

**2.** Fill in the form:

- **Account type:** pick **Client** for a customer. You only see this choice if you can make more than one type. Admins and technicians always make a client account.
- **Organization:** the company or shop the account is for, for example "Kopi Senja Bandung".
- **Main user**, the person who will sign in:
    - **Username:** what they type to sign in. Letters, digits, dot, underscore and hyphen only.
    - **Full name:** the person's name, not the company's.
    - **Email:** optional. If you fill it in, we email them their username, the password and where to sign in. Password resets also go to this address.
    - **Password:** a temporary one, at least 8 characters. They choose their own the first time they sign in.
- **Limits:**
    - **Screens:** how many screens they can connect. Leave it blank for no limit.
    - **Storage (GB):** how much media they can upload. Leave it blank for no limit.
- **Active until:** optional. After this day the account becomes read-only: they can sign in and look, but not change anything. Their screens keep playing. Leave it blank for no end date.

Click **Create**.

![The New account form, filled in](images/monitoring/03-new-account.png)

**3.** The account is ready. The box tells you whether we emailed the sign-in details.

![The account is ready](images/monitoring/04-account-ready.png)

If there's no email, or the email didn't go out, send these yourself:

- their **username** and **password**
- the address to sign in: **app.marien.co.id**

!!! warning
    Pass the password on in a safe way, not in a public group chat. It's only temporary: they choose their own the first time they sign in.

**4.** The new account appears in the list. Until they sign in and choose their own password, it shows a **Temporary password** tag.

![The new account in the list, with its menu open](images/monitoring/05-account-actions.png)

Next, they can connect their first screen. Send them [Connect a Screen](connecting-a-screen.md).

## Change an account later

Click the three dots at the end of the account's row:

- **Edit limits:** change the number of screens, the storage or the end date. To renew an account that has expired, pick a new day or remove the end date.
- **Reset password:** give them a new temporary password, for example when they forget theirs. They choose their own again when they next sign in.
- **Change type:** move an account between admin, technician and client. Only the owner can do this. Limits and the end date stay as they are.

!!! note
    Admins can change the limits and reset passwords of client accounts. Technicians can make client accounts, but can't change limits or reset passwords. Ask an admin when a customer needs that.
