INSERT INTO DICRI.dbo.ExpedienteEstado (ExpedienteEstadoId,Nombre,Descripcion,FechaCreacion) VALUES
	 (1,N'Creado',N'Creado','2025-11-19 06:53:55.2078632'),
	 (2,N'Eliminado',N'Eliminado','2025-11-21 01:38:41.0969063'),
	 (3,N'En Revision',N'En Revision','2025-11-21 01:38:56.1425829'),
	 (4,N'Rechazado',N'Rechazado','2025-11-21 01:39:12.7835856'),
	 (5,N'Finalizado',N'Finalizado','2025-11-21 01:39:23.8322331');

GO;

INSERT INTO DICRI.dbo.Rol (RolId,Nombre,Descripcion,FechaCreacion) VALUES
	 (1,N'TECNICO',N'Rol del tecnico','2025-11-20 05:03:13.0154796'),
	 (2,N'COORDINADOR',N'Rol de coordinador','2025-11-20 05:04:40.0538313');

GO;

INSERT INTO DICRI.dbo.Usuario (UsuarioId,Username,PasswordHash,Nombres,Apellidos,Email,EstaActivo,FechaCreacion,FechaActualizacion) VALUES
	 (2,N'Tecnico',N'TEST',N'Tecnico',N'1',N'tecnico@gmail.com',1,'2025-11-19 06:49:31.6464082','2025-11-19 06:49:31.6464082'),
	 (3,N'Coordinador',N'TEST',N'Coordinador',N'1',N'coordinador@gmail.com',1,'2025-11-19 06:49:31.6464082','2025-11-19 06:49:31.6464082');

INSERT INTO DICRI.dbo.UsuarioRol (UsuarioId,RolId,FechaCreacion) VALUES
	 (2,1,'2025-11-20 06:28:47.0326128'),
	 (3,2,'2025-11-20 06:28:51.5380066');
