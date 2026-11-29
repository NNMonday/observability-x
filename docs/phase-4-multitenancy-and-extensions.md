# Phase 4 — Multi-tenancy and Extensions

## 13. Multi-tenancy and RBAC  
- **Multi-Tenant Architecture:** Support multiple organizations or teams within one deployment.  Each tenant has isolated data (via label namespaces or entirely separate TSDB store).  Shared clusters (like Grafana Cloud) may require this.  Alternatively, isolate by path/cluster for early versions (each org has separate Prometheus instance).  
- **RBAC Model:** Define built-in roles (Admin, Editor, Viewer) per organization.  Admins manage user/team roles and global settings; Editors create dashboards/alerts; Viewers see dashboards and alert status.  Users belong to teams/groups.  
- **Fine-Grained Permissions:** Optionally allow restricting actions (e.g. who can modify alerts vs dashboards) or data access by label scope.  For example, namespace-based RBAC in Kubernetes-inspired model.  
- **API Keys:** Users can create API tokens or read-only viewer keys for dashboard embedding or automation.

## 22. Extensibility and Plugins (Non-Goal)  
Per requirements, we will **not** implement Grafana-style plugin support in MVP.  Instead, extensibility will be via APIs and **Apps**, for example: users can add external data sources (via built-in connectors) or use the HTTP API for custom integrations.  In future versions, a lightweight plugin model (e.g. for custom panel types) could be considered, but it’s out of current scope.
