
# MERLIN Distributed Network


```text
                    🌸 MERLIN NETWORK
                         │
          ┌──────────────┼──────────────┐
          │              │              │
          ▼              ▼              ▼
      ┌────────┐     ┌────────┐     ┌────────┐
      │ MERLIN-01│◄───►│ MERLIN-02│◄───►│ MERLIN-03│    + tai enemmän
      │  IRCd  │     │  IRCd  │     │  IRCd  │
      └───┬────┘     └───┬────┘     └───┬────┘
          │              │              │
       clients        clients        clients
          │              │              │
          └──────────────┼──────────────┘
                         │
                  distributed state
                         │
             ┌───────────┴───────────┐
             │                       │
        client state           channel state
             │                       │
        nick / user             members / servers


```

## Uuden palvelimen liittyminen hajautettuun verkkoon

```text
                         🌸 MERLIN NETWORK
                              │
              ┌───────────────┼───────────────┐
              │               │               │
              ▼               ▼               ▼
         ┌────────┐      ┌────────┐      ┌────────┐
         │ MERLIN-01│◄────►│ MERLIN-02│◄────►│ MERLIN-03│
         └────────┘      └────────┘      └────────┘
                              ▲
                              │
                         MERLIN S2S
                              │
                              │
                         ┌────┴────┐
                         │ MERLIN-04 │
                         │  IRCd   │
                         └────┬────┘
                              │
                              ▼
                         uusi käyttäjä


                    NETWORK GROWS
                         │
                         ▼

              MERLIN-01 ─ MERLIN-02 ─ MERLIN-03
                           │
                           │
                        MERLIN-04
                           │
                        clients


```