FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY Darsikhoon.slnx Directory.Build.props ./
COPY src/Darsikhoon.Domain/Darsikhoon.Domain.csproj src/Darsikhoon.Domain/
COPY src/Darsikhoon.Application/Darsikhoon.Application.csproj src/Darsikhoon.Application/
COPY src/Darsikhoon.Persistence/Darsikhoon.Persistence.csproj src/Darsikhoon.Persistence/
COPY src/Darsikhoon.Infrastructure/Darsikhoon.Infrastructure.csproj src/Darsikhoon.Infrastructure/
COPY src/Darsikhoon.Api/Darsikhoon.Api.csproj src/Darsikhoon.Api/
COPY tests/Darsikhoon.Api.Tests/Darsikhoon.Api.Tests.csproj tests/Darsikhoon.Api.Tests/
RUN dotnet restore src/Darsikhoon.Api/Darsikhoon.Api.csproj
COPY . .
RUN dotnet publish src/Darsikhoon.Api/Darsikhoon.Api.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .
ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080
ENTRYPOINT ["dotnet", "Darsikhoon.Api.dll"]
